'use client'

import { createContext, useContext, useEffect, useState } from 'react'

// Typen für den Auth-Kontext
interface User {
  id: string
  email: string
  name: string
}

interface Session {
  user: User
  access_token: string
}

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  signInWithGoogle: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

// Erstellt den Auth-Kontext
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// AuthProvider-Komponente für die gesamte Anwendung
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  // Lädt die initiale Session beim Start der Anwendung
  useEffect(() => {
    const getInitialSession = async () => {
      try {
        // Mock-Session für Demo-Zwecke
        const mockUser: User = {
          id: '1',
          email: 'demo@rentit.com',
          name: 'Demo User'
        }
        const mockSession: Session = {
          user: mockUser,
          access_token: 'mock-token'
        }
        setSession(mockSession)
        setUser(mockUser)
      } catch (error) {
        console.error('Fehler beim Laden der Session:', error)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()
  }, [])

  // Anmeldung mit E-Mail und Passwort
  const signIn = async (email: string, password: string) => {
    try {
      // Mock-Anmeldung für Demo-Zwecke
      const mockUser: User = {
        id: '1',
        email,
        name: 'Demo User'
      }
      const mockSession: Session = {
        user: mockUser,
        access_token: 'mock-token'
      }
      setSession(mockSession)
      setUser(mockUser)
    } catch (error) {
      console.error('Fehler bei der Anmeldung:', error)
      throw error
    }
  }

  // Registrierung mit E-Mail, Passwort und Name
  const signUp = async (email: string, password: string, name: string) => {
    try {
      // Mock-Registrierung für Demo-Zwecke
      const mockUser: User = {
        id: '1',
        email,
        name
      }
      const mockSession: Session = {
        user: mockUser,
        access_token: 'mock-token'
      }
      setSession(mockSession)
      setUser(mockUser)
    } catch (error) {
      console.error('Fehler bei der Registrierung:', error)
      throw error
    }
  }

  // Abmeldung
  const signOut = async () => {
    try {
      setSession(null)
      setUser(null)
    } catch (error) {
      console.error('Fehler bei der Abmeldung:', error)
      throw error
    }
  }

  // Google-Anmeldung
  const signInWithGoogle = async () => {
    try {
      // Mock-Google-Anmeldung für Demo-Zwecke
      const mockUser: User = {
        id: '1',
        email: 'demo@gmail.com',
        name: 'Google User'
      }
      const mockSession: Session = {
        user: mockUser,
        access_token: 'mock-google-token'
      }
      setSession(mockSession)
      setUser(mockUser)
    } catch (error) {
      console.error('Fehler bei der Google-Anmeldung:', error)
      throw error
    }
  }

  // Passwort zurücksetzen
  const resetPassword = async (email: string) => {
    try {
      // Mock-Passwort-Reset für Demo-Zwecke
      console.log(`Passwort-Reset für ${email} angefordert`)
    } catch (error) {
      console.error('Fehler beim Zurücksetzen des Passworts:', error)
      throw error
    }
  }

  const value: AuthContextType = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    signInWithGoogle,
    resetPassword,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook zum Verwenden des Auth-Kontexts
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth muss innerhalb eines AuthProviders verwendet werden')
  }
  return context
}
