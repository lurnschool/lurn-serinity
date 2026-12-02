import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireCoach } from '@/lib/api-auth'

export async function GET(req, { params }) {
  const auth = await requireCoach()
  if (auth.error) return auth.error
  const { id } = await params

  try {
    const programme = await prisma.programme.findUnique({
      where: { id },
      include: { exercices: { include: { equipement: true }, orderBy: { ordre: 'asc' } } },
    })
    if (!programme) return NextResponse.json({ error: 'Non trouvé' }, { status: 404 })
    return NextResponse.json(programme)
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function PUT(req, { params }) {
  const auth = await requireCoach()
  if (auth.error) return auth.error
  const { id } = await params

  try {
    const data = await req.json()
    const programme = await prisma.programme.update({
      where: { id },
      data: {
        nom: data.nom,
        description: data.description,
        objectif: data.objectif,
        niveau: data.niveau,
        duree: parseInt(data.duree),
        image: data.image,
      },
    })
    return NextResponse.json(programme)
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function DELETE(req, { params }) {
  const auth = await requireCoach()
  if (auth.error) return auth.error
  const { id } = await params

  try {
    await prisma.programme.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
