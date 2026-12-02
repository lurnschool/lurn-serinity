import { trainingAuthConfigured } from '@/lib/auth'
import LoginForm from './LoginForm'

export default function ConnexionPage() {
  return <LoginForm authAvailable={trainingAuthConfigured()} />
}
