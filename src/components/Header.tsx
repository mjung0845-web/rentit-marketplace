import { Link } from 'react-router-dom'
import { useAuth } from './AuthProvider'
import Navbar from './Navbar'

export default function Header() {
  const { user } = useAuth()

  return (
    <header className="bg-white shadow-soft sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-bold text-gray-900">RentIt</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/browse" className="text-gray-600 hover:text-primary-600 transition-colors">
              Produkte durchsuchen
            </Link>
            <Link to="/create" className="text-gray-600 hover:text-primary-600 transition-colors">
              Produkt erstellen
            </Link>
            {user && (
              <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 transition-colors">
                Dashboard
              </Link>
            )}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="text-gray-600 hover:text-primary-600 transition-colors">
                  {user.name}
                </Link>
                <Link to="/auth/signin" className="btn-primary">
                  Abmelden
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/auth/signin" className="text-gray-600 hover:text-primary-600 transition-colors">
                  Anmelden
                </Link>
                <Link to="/auth/signup" className="btn-primary">
                  Registrieren
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <Navbar />
    </header>
  )
}
