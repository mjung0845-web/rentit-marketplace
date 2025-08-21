import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, Save } from 'lucide-react'
import { productService } from '../services/api'
import { PRODUCT_CATEGORIES, QUALITY_LEVELS } from '../types/product'

export default function CreatePage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    pricePerDay: '',
    quality: 'gut' as const,
    deposit: '',
    description: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await productService.createProduct(formData)
      navigate('/browse')
    } catch (error) {
      console.error('Fehler beim Erstellen des Produkts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Produkt erstellen
            </h1>
            <p className="text-lg text-gray-600">
              Stelle dein Produkt online und verdiene Geld damit
            </p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-soft p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Produktname *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="z.B. Camping-Zelt, Bohrmaschine, Party-Zelt"
                  className="input-field"
                />
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Kategorie *
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="select-field"
                >
                  <option value="">Kategorie auswählen</option>
                  {PRODUCT_CATEGORIES.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Price and Deposit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="pricePerDay" className="block text-sm font-medium text-gray-700 mb-2">
                    Preis pro Tag (€) *
                  </label>
                  <input
                    type="number"
                    id="pricePerDay"
                    name="pricePerDay"
                    required
                    min="0"
                    step="0.01"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="deposit" className="block text-sm font-medium text-gray-700 mb-2">
                    Kaution (€) *
                  </label>
                  <input
                    type="number"
                    id="deposit"
                    name="deposit"
                    required
                    min="0"
                    step="0.01"
                    value={formData.deposit}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Quality */}
              <div>
                <label htmlFor="quality" className="block text-sm font-medium text-gray-700 mb-2">
                  Qualität *
                </label>
                <select
                  id="quality"
                  name="quality"
                  required
                  value={formData.quality}
                  onChange={handleChange}
                  className="select-field"
                >
                  {QUALITY_LEVELS.map(quality => (
                    <option key={quality.value} value={quality.value}>{quality.label}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Beschreibung
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Beschreibe dein Produkt detailliert..."
                  className="input-field resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Wird erstellt...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Produkt erstellen
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <div className="flex items-start">
              <Package className="w-6 h-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  Tipps für erfolgreiche Vermietung
                </h3>
                <ul className="text-blue-800 space-y-1 text-sm">
                  <li>• Mache hochwertige Fotos von deinem Produkt</li>
                  <li>• Beschreibe den Zustand genau und ehrlich</li>
                  <li>• Setze faire Preise basierend auf dem Marktwert</li>
                  <li>• Reagiere schnell auf Anfragen von Mietern</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
