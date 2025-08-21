import { User, Mail, Phone, MapPin, Edit, Save } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Mein Profil
            </h1>
            <p className="text-lg text-gray-600">
              Verwalte deine persönlichen Informationen
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-8">
            <div className="flex items-center mb-8">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mr-6">
                <User className="w-10 h-10 text-primary-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Demo User</h2>
                <p className="text-gray-600">Mitglied seit 2024</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    Vorname
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      id="firstName"
                      defaultValue="Demo"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nachname
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      id="lastName"
                      defaultValue="User"
                      className="input-field pl-10"
                    />
                  </div>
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
                    defaultValue="demo@rentit.com"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefonnummer
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+49 123 456789"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Standort
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    id="location"
                    placeholder="Berlin, Deutschland"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="btn-primary w-full flex items-center justify-center">
                  <Save className="w-5 h-5 mr-2" />
                  Änderungen speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
