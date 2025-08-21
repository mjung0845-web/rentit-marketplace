import { Link } from 'react-router-dom'
import { Home, Search, Package } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="container-custom text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl font-bold text-primary-600 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Seite nicht gefunden
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Die Seite, die du suchst, existiert nicht oder wurde verschoben.
          </p>
          
          <div className="space-y-4">
            <Link to="/" className="btn-primary w-full flex items-center justify-center">
              <Home className="w-5 h-5 mr-2" />
              Zur Startseite
            </Link>
            
            <Link to="/browse" className="btn-secondary w-full flex items-center justify-center">
              <Search className="w-5 h-5 mr-2" />
              Produkte durchsuchen
            </Link>
            
            <Link to="/create" className="btn-secondary w-full flex items-center justify-center">
              <Package className="w-5 h-5 mr-2" />
              Produkt erstellen
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
