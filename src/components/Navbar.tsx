import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Package, User, LogOut } from 'lucide-react'
import { useAuth } from './AuthProvider'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
      setIsOpen(false)
    } catch (error) {
      console.error('Fehler bei der Abmeldung:', error)
    }
  }

  return (
    <div className="md:hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-soft-lg border-t border-gray-200 z-50">
          <div className="px-4 py-6 space-y-4">
            {/* Navigation Links */}
            <Link
              to="/browse"
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <Package className="w-5 h-5 mr-3" />
              Produkte durchsuchen
            </Link>

            <Link
              to="/create"
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <Package className="w-5 h-5 mr-3" />
              Produkt erstellen
            </Link>

            {user && (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  <Package className="w-5 h-5 mr-3" />
                  Dashboard
                </Link>

                <Link
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  <User className="w-5 h-5 mr-3" />
                  Profil
                </Link>

                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center px-4 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Abmelden
                </button>
              </>
            )}

            {!user && (
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  to="/auth/signin"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-3 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Anmelden
                </Link>
                <Link
                  to="/auth/signup"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-3 px-4 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-colors"
                >
                  Registrieren
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
