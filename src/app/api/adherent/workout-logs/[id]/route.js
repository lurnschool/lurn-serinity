import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { requireAdherent } from '@/lib/api-auth'

const VALID_STATUS = new Set(['PLANNED','IN_PROGRESS','COMPLETED','SKIPPED','CANCELLED'])

/**
 * GET /api/adherent/workout-logs/[id]
 * Détail d'une séance avec :
 *  - les sets loggés ;
 *  - la prescription d'origine (sessionExercises de la séance prescrite).
 */
export async function GET(_req, { params }) {
  const auth = await requireAdherent()
  if (auth.error) return auth.error
  const { id } = await params

  const log = await prisma.workoutLog.findFirst({
    where: { id, clientId: auth.client.id },
    include: {
      workoutSetLogs: {
        orderBy: [{ sessionExerciseId: 'asc' }, { setNumber: 'asc' }],
      },
      programmeSession: {
        include: {
          programmeWeek: {
            select: {
              weekNumber: true,
              programme: { select: { id: true, nom: true, niveau: true, objectif: true } },
            },
          },
          sessionExercises: {
            orderBy: { order: 'asc' },
            include: {
              exerciseLibrary: {
                select: {
                  id: true, name: true, slug: true, primaryMuscleGroup: true,
                  level: true, equipment: true, instructions: true,
                },
              },
            },
          },
        },
      },
    },
  })

  if (!log) return NextResponse.json({ error: 'Séance introuvable' }, { status: 404 })
  return NextResponse.json(log)
}

/**
 * PATCH /api/adherent/workout-logs/[id]
 * Met à jour le status / RPE séance / notes adhérent / completedAt.
 *
 * Si status COMPLETED, fixe completedAt = now() et avance la position du
 * client (currentWeek/currentSession) dans son ClientProgramme.
 */
export async function PATCH(req, { params }) {
  const auth = await requireAdherent()
  if (auth.error) return auth.error
  const { id } = await params

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'JSON invalide' }, { status: 400 }) }

  const log = await prisma.workoutLog.findFirst({
    where: { id, clientId: auth.client.id },
    include: {
      programmeSession: {
        include: { programmeWeek: { select: { weekNumber: true, programmeId: true } } },
      },
    },
  })
  if (!log) return NextResponse.json({ error: 'Séance introuvable' }, { status: 404 })

  const data = {}
  if (body.status !== undefined) {
    if (!VALID_STATUS.has(body.status)) return NextResponse.json({ error: 'status invalide' }, { status: 400 })
    data.status = body.status
    if (body.status === 'COMPLETED' && !log.completedAt) {
      data.completedAt = new Date()
    }
  }
  if (body.perceivedDifficulty !== undefined) {
    const n = Number(body.perceivedDifficulty)
    if (n != null && Number.isFinite(n)) data.perceivedDifficulty = Math.max(1, Math.min(10, n))
  }
  if (body.clientNotes !== undefined) data.clientNotes = String(body.clientNotes || '')

  const updated = await prisma.$transaction(async (tx) => {
    if (data.status !== 'COMPLETED' || log.status === 'COMPLETED') {
      return tx.workoutLog.update({ where: { id: log.id }, data })
    }

    const completed = await tx.workoutLog.updateMany({
      where: { id: log.id, status: { not: 'COMPLETED' } },
      data,
    })
    const session = log.programmeSession
    if (completed.count && session) {
      const assignment = await tx.clientProgramme.findFirst({
        where: {
          clientId: auth.client.id,
          programmeId: session.programmeWeek.programmeId,
          status: 'ACTIF',
          ...(log.clientProgrammeId ? { id: log.clientProgrammeId } : {}),
        },
        include: {
          programme: {
            include: {
              weeks: {
                orderBy: { weekNumber: 'asc' },
                include: { sessions: { orderBy: { sessionNumber: 'asc' } } },
              },
            },
          },
        },
      })

      if (assignment) {
        if (!log.clientProgrammeId) {
          await tx.workoutLog.update({
            where: { id: log.id },
            data: { clientProgrammeId: assignment.id },
          })
        }

        const weeks = assignment.programme.weeks
        const weekIndex = weeks.findIndex((week) => week.weekNumber === assignment.currentWeek)
        const week = weeks[weekIndex]
        const sessionIndex = week?.sessions.findIndex((item) => item.sessionNumber === assignment.currentSession) ?? -1

        if (week?.sessions[sessionIndex]?.id === session.id) {
          const nextWeek = weeks.slice(weekIndex + 1).find((item) => item.sessions.length)
          const nextSession = week.sessions[sessionIndex + 1] ?? nextWeek?.sessions[0]
          await tx.clientProgramme.updateMany({
            where: {
              id: assignment.id,
              status: 'ACTIF',
              currentWeek: assignment.currentWeek,
              currentSession: assignment.currentSession,
            },
            data: nextSession
              ? {
                  currentWeek: nextSession.programmeWeekId === week.id ? week.weekNumber : nextWeek.weekNumber,
                  currentSession: nextSession.sessionNumber,
                }
              : { status: 'TERMINE', endDate: new Date() },
          })
        }
      }
    }

    return tx.workoutLog.findUnique({ where: { id: log.id } })
  })

  return NextResponse.json(updated)
}
