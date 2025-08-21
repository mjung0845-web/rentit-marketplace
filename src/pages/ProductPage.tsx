import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Package, Calendar, Euro, Shield } from 'lucide-react'
import { productService } from '../services/api'
import { Product } from '../types/product'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadProduct(id)
    }
  }, [id])

  const loadProduct = async (productId: string) => {
    try {
      setLoading(true)
      const productData = await productService.getProductById(productId)
      setProduct(productData)
    } catch (error) {
      console.error('Fehler beim Laden des Produkts:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="h-96 bg-gray-200 rounded-lg"></div>
                <div className="space-y-4">
                  <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Produkt nicht gefunden
            </h1>
            <p className="text-gray-600 mb-6">
              Das gesuchte Produkt existiert nicht oder wurde entfernt.
            </p>
            <Link to="/browse" className="btn-primary">
              Alle Produkte durchsuchen
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link 
            to="/browse" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Zurück zur Übersicht
          </Link>

          {/* Product Details */}
          <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="p-8">
                <img
                  src={product.imageUrl || `https://via.placeholder.com/600x400/3b82f6/ffffff?text=${encodeURIComponent(product.name)}`}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>

              {/* Product Info */}
              <div className="p-8">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="px-3 py-1 bg-gray-100 rounded-full">
                      {product.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full ${
                      product.quality === 'neuwertig' ? 'bg-purple-100 text-purple-800' :
                      product.quality === 'sehr gut' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {product.quality}
                    </span>
                  </div>
                </div>

                {/* Price and Deposit */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
                    <div className="flex items-center">
                      <Euro className="w-5 h-5 text-primary-600 mr-2" />
                      <span className="text-gray-700">Preis pro Tag</span>
                    </div>
                    <span className="text-2xl font-bold text-primary-600">
                      €{product.pricePerDay}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-gray-600 mr-2" />
                      <span className="text-gray-700">Kaution</span>
                    </div>
                    <span className="text-xl font-semibold text-gray-900">
                      €{product.deposit}
                    </span>
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-6">
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                    product.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.available ? 'Verfügbar' : 'Nicht verfügbar'}
                  </div>
                </div>

                {/* Description */}
                {product.description && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Beschreibung
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button 
                    disabled={!product.available}
                    className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                      product.available
                        ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {product.available ? 'Jetzt mieten' : 'Nicht verfügbar'}
                  </button>
                  
                  <button className="w-full py-3 px-6 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white rounded-xl font-semibold transition-all duration-200">
                    Kontakt aufnehmen
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 bg-white rounded-2xl shadow-soft p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Weitere Informationen
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Flexible Mietdauer</h3>
                <p className="text-gray-600 text-sm">
                  Miete für einen Tag oder mehrere Wochen - ganz nach deinen Bedürfnissen
                </p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Sichere Abwicklung</h3>
                <p className="text-gray-600 text-sm">
                  Alle Transaktionen werden sicher über unsere Plattform abgewickelt
                </p>
              </div>
              <div className="text-center">
                <Package className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Qualitätsgarantie</h3>
                <p className="text-gray-600 text-sm">
                  Alle Produkte werden vor der Vermietung auf Qualität geprüft
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
