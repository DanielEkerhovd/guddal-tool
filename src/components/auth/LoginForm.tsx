import { useState, type FormEvent } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

interface LoginFormProps {
  onToggleMode: () => void
  isSignUp: boolean
}

export function LoginForm({ onToggleMode, isSignUp }: LoginFormProps) {
  const { signIn, signUp } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    if (isSignUp) {
      const { error } = await signUp(email, password)
      if (error) {
        setError(error.message)
      } else {
        setMessage('Sjekk e-posten din for bekreftelseslenke.')
      }
    } else {
      const { error } = await signIn(email, password)
      if (error) {
        setError(error.message)
      }
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="E-post"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="din@epost.no"
        required
      />
      <Input
        label="Passord"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        minLength={6}
      />

      {error && (
        <p className="text-sm text-danger bg-danger/10 px-3 py-2 rounded-lg">{error}</p>
      )}
      {message && (
        <p className="text-sm text-success bg-success/10 px-3 py-2 rounded-lg">{message}</p>
      )}

      <Button type="submit" disabled={loading} className="w-full mt-2">
        {loading ? 'Laster...' : isSignUp ? 'Registrer' : 'Logg inn'}
      </Button>

      <p className="text-sm text-text-secondary text-center">
        {isSignUp ? 'Har du allerede en konto?' : 'Har du ikke en konto?'}{' '}
        <button
          type="button"
          onClick={onToggleMode}
          className="text-accent hover:text-accent-hover font-medium"
        >
          {isSignUp ? 'Logg inn' : 'Registrer'}
        </button>
      </p>
    </form>
  )
}
