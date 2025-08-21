import { Link } from 'react-router-dom'
import { User, Mail, Lock, ArrowRight } from 'lucide-react'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="container-custom">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Konto erstellen
            </h1>
            <p className="text-gray-600">
              Werde Teil der RentIt-Community
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Vollständiger Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Max Mustermann"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-Mail-Adresse
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="deine@email.com"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Passwort
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    id="password"
                    required
                    placeholder="••••••••"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Passwort bestätigen
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    id="confirmPassword"
                    required
                    placeholder="••••••••"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" required />
                <span className="ml-2 text-sm text-gray-700">
                  Ich stimme den{' '}
                  <a href="#" className="text-primary-600 hover:text-primary-700">
                    Nutzungsbedingungen
                  </a>{' '}
                  und der{' '}
                  <a href="#" className="text-primary-600 hover:text-primary-700">
                    Datenschutzerklärung
                  </a>{' '}
                  zu
                </span>
              </div>

              <button type="submit" className="btn-primary w-full flex items-center justify-center">
                Konto erstellen
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Bereits ein Konto?{' '}
                <Link to="/auth/signin" className="text-primary-600 hover:text-primary-700 font-medium">
                  Jetzt anmelden
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
