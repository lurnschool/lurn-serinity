'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import BrandLogo from '@/components/BrandLogo'

export default function LoginForm({ authAvailable, siteOrigin }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!authAvailable || loading) return
    const fields = new FormData(event.currentTarget)
    setError('')
    setLoading(true)
    try {
      const result = await signIn('credentials', {
        email: fields.get('email'),
        password: fields.get('password'),
        redirect: false,
      })
      if (result?.ok) {
        router.push('/')
      } else {
        setError('Adresse e-mail ou mot de passe incorrect.')
      }
    } catch {
      setError('La connexion a échoué. Réessaie dans un instant.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-0">
      <header className="border-b border-white/10">
        <div className="mx-auto flex min-h-16 max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 sm:px-8">
          <a href={siteOrigin} aria-label="Accueil City Coaching"><BrandLogo /></a>
          <nav className="flex items-center gap-5 text-sm font-medium text-surface-700" aria-label="City Coaching">
            <a href={`${siteOrigin}/boutique`} className="hidden hover:text-white sm:inline">Boutique</a>
            <a href={`${siteOrigin}/mon-espace`} className="hover:text-white">Espace adhérent</a>
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] items-stretch gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-8 lg:py-20">
        <section className="self-center py-2 lg:pr-8" aria-labelledby="login-title">
          <p className="city-kicker">Espace adhérent · Archiac</p>
          <h1 id="login-title" className="mt-4 text-5xl font-black leading-[.95] tracking-[-.068em] text-surface-950 sm:text-6xl">
            Mon <span className="city-gradient-text">entraînement.</span>
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-surface-700">Retrouve ton programme, ta prochaine séance et l’historique de tes charges.</p>

          {!authAvailable && (
            <p role="status" className="mt-6 rounded-xl border border-brand-400/25 bg-brand-400/10 p-3 text-sm text-brand-300">
              Aperçu de la nouvelle app. Pour utiliser ton compte, <a href="https://city-coaching.vercel.app/adherent" className="font-semibold underline underline-offset-4">ouvre l’app en ligne</a>.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6">
            {error && <p role="alert" className="mb-3 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
            <fieldset disabled={!authAvailable || loading} className="min-w-0 space-y-4">
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-surface-800">Adresse e-mail</label>
                <input className="input-field" id="login-email" name="email" type="email" placeholder="toi@exemple.fr" autoComplete="email" required />
              </div>
              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-surface-800">Mot de passe</label>
                <input className="input-field" id="login-password" name="password" type="password" autoComplete="current-password" required />
              </div>
              <button type="submit" className="btn-primary h-12 w-full justify-center !rounded-full !font-bold">
                {loading ? 'Connexion…' : 'Se connecter'}
              </button>
            </fieldset>
          </form>
          <p className="mt-5 text-sm leading-relaxed text-surface-700">
            Premier accès ou mot de passe oublié ?{' '}
            <a href={`${siteOrigin}/contact?source=info&location=app_entrainement`} className="font-semibold text-brand-300 underline underline-offset-4">Contacte l’équipe</a>
          </p>
        </section>

        <aside className="city-login-photo relative hidden min-h-[34rem] flex-col justify-end overflow-hidden rounded-3xl p-8 lg:flex xl:p-11" aria-label="Le plateau de City Coaching à Archiac">
          <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-surface-0/25 to-transparent" aria-hidden="true" />
          <div className="relative">
            <p className="city-kicker">City Coaching · La salle</p>
            <p className="mt-3 text-5xl font-black leading-[.94] tracking-[-.064em] text-white">Ta salle.<br /><span className="city-gradient-text">Ton rythme.</span></p>
          </div>
        </aside>
      </div>
    </div>
  )
}
