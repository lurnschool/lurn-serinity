import { trainingAuthConfigured } from '@/lib/auth'
import LoginForm from './LoginForm'

export default function ConnexionPage() {
  const siteOrigin = process.env.VERCEL_GIT_COMMIT_REF === 'refonte/entrainement-adherents'
    ? 'https://citycoaching-website-officiel-git-refonte-ex-b14b68-lurn-school.vercel.app'
    : 'https://www.citycoaching17.com'
  return <LoginForm authAvailable={trainingAuthConfigured()} siteOrigin={siteOrigin} />
}
