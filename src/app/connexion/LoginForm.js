'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import BrandLogo from '@/components/BrandLogo'

const HERO_IMAGE = 'https://www.citycoaching17.com/images/ambiance.jpg'
const MEMBER_URL = 'https://www.citycoaching17.com/mon-espace'
const HELP_URL = 'https://www.citycoaching17.com/contact?source=info&location=app_entrainement'

export default function LoginForm({ authAvailable }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!authAvailable) return
    setError('')
    setLoading(true)

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (res?.error) {
      setError('Email ou mot de passe incorrect')
      setLoading(false)
    } else {
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen bg-surface-0 flex">
      {/* === HERO IMAGE — desktop gauche, mobile fullscreen background === */}
      <div
        className="hidden lg:flex lg:w-3/5 xl:w-2/3 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        {/* Overlay sombre + gradient brand */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-0/80 via-surface-0/65 to-brand-900/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,197,94,0.18),transparent_60%)]" />

        {/* Contenu hero */}
        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 w-full">
          <BrandLogo size="2xl" variant="light" />

          <div className="max-w-xl">
            <p className="text-brand-300 ui-section-label mb-3">City Coaching · Archiac</p>
            <p className="text-hero text-white leading-[1.05] tracking-tight">
              Ton programme.<br />
              <span className="text-brand-400">Tes progrès.</span>
            </p>
            <p className="mt-5 text-base text-surface-700 max-w-md leading-relaxed">
              Choisis un programme, enregistre tes séries et retrouve ta progression entre deux séances.
            </p>
          </div>

          <a href={MEMBER_URL} className="self-start text-sm font-medium text-white/80 underline underline-offset-4 hover:text-white">
            Retour à l’espace adhérent
          </a>
        </div>
      </div>

      {/* === FORM ZONE === */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 relative">
        {/* Background mobile (caché desktop) */}
        <div
          className="lg:hidden absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="lg:hidden absolute inset-0 bg-surface-0/85 backdrop-blur-sm" />

        <div className="relative z-10 w-full max-w-md">
          {/* Logo mobile-only */}
          <div className="lg:hidden text-center mb-8">
            <BrandLogo size="3xl" variant="light" className="mx-auto mb-2" />
            <p className="text-xs font-medium uppercase tracking-widest text-brand-400">Ton app d’entraînement</p>
          </div>

          <div className="mb-6 lg:mb-8">
            <h1 className="text-display text-surface-950 leading-tight">Mon entraînement</h1>
            <p className="text-sm text-surface-700 mt-2">Connecte-toi avec les identifiants transmis par l’équipe.</p>
          </div>

          {!authAvailable && (
            <p role="status" className="mb-4 rounded-xl border border-brand-500/25 bg-brand-500/10 p-3 text-sm leading-relaxed text-white">
              Aperçu de l’écran de connexion. Pour utiliser ton compte, ouvre{' '}
              <a href="https://city-coaching.vercel.app/adherent" className="font-semibold text-brand-300 underline underline-offset-4">
                l’application City Coaching.
              </a>
            </p>
          )}

          {/* Form */}
          <div className="bg-surface-100/80 backdrop-blur-md border border-surface-200 rounded-2xl p-6 lg:p-7 shadow-card">
            <form onSubmit={handleSubmit}>
              <fieldset disabled={!authAvailable} className="min-w-0 space-y-4">
                {error && (
                  <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-sm flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 3.75h.007v.008H12v-.008Zm0-13.5a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
                    </svg>
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="login-email" className="block text-xs font-medium text-surface-700 mb-1.5">Adresse e-mail</label>
                  <input
                    className="input-field"
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="toi@exemple.fr"
                    autoComplete="email"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-xs font-medium text-surface-700 mb-1.5">Mot de passe</label>
                  <input
                    className="input-field"
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    required
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full justify-center h-11 mt-2 text-base">
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      Connexion…
                    </span>
                  ) : 'Se connecter'}
                </button>
              </fieldset>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-surface-700">
            Premier accès ou mot de passe oublié ?{' '}
            <a href={HELP_URL} className="font-semibold text-brand-300 underline underline-offset-4 hover:text-brand-200">
              Contacte l’équipe
            </a>
          </p>
          <a href={MEMBER_URL} className="mt-4 block text-center text-sm text-surface-700 underline underline-offset-4 lg:hidden">
            Retour à l’espace adhérent
          </a>
        </div>
      </div>
    </div>
  )
}
