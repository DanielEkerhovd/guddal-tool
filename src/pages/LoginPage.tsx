import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { LoginForm } from '../components/auth/LoginForm'
import { ThemeToggle } from '../components/ui/ThemeToggle'

export function LoginPage() {
  const { session, loading } = useAuth()
  const [isSignUp, setIsSignUp] = useState(false)

  if (!loading && session) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-text-primary">gudtool</h1>
          <p className="text-text-secondary mt-1">
            {isSignUp ? 'Opprett ny konto' : 'Logg inn for å fortsette'}
          </p>
        </div>
        <div className="bg-bg-surface border border-border rounded-xl p-6">
          <LoginForm
            isSignUp={isSignUp}
            onToggleMode={() => setIsSignUp(!isSignUp)}
          />
        </div>
      </div>
    </div>
  )
}
