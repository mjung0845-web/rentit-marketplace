import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Hauptfooter */}
      <div className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo und Beschreibung */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">R</span>
                </div>
                <span className="text-xl font-bold text-white">RentIt</span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Dein einfacher Marktplatz für Produktvermietung. Entdecke und vermiete Produkte aller Art - 
                von Camping-Ausrüstung bis Werkzeug.
              </p>
            </div>

            {/* Plattform Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Plattform</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:text-primary-400 transition-colors">
                    Startseite
                  </Link>
                </li>
                <li>
                  <Link href="/browse" className="hover:text-primary-400 transition-colors">
                    Produkte durchsuchen
                  </Link>
                </li>
                <li>
                  <Link href="/create" className="hover:text-primary-400 transition-colors">
                    Produkt erstellen
                  </Link>
                </li>
              </ul>
            </div>

            {/* Kategorien */}
            <div>
              <h4 className="font-semibold text-white mb-4">Kategorien</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/browse?category=Camping" className="hover:text-primary-400 transition-colors">
                    Camping
                  </Link>
                </li>
                <li>
                  <Link href="/browse?category=Party" className="hover:text-primary-400 transition-colors">
                    Party
                  </Link>
                </li>
                <li>
                  <Link href="/browse?category=Werkzeug" className="hover:text-primary-400 transition-colors">
                    Werkzeug
                  </Link>
                </li>
                <li>
                  <Link href="/browse?category=Sport" className="hover:text-primary-400 transition-colors">
                    Sport
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Kundenerfahrungen im Apple-Stil */}
      <div className="bg-gray-800 py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Das sagen unsere Kunden
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Entdecke, warum Tausende von Menschen RentIt für ihre Vermietungsbedürfnisse nutzen
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kundenbewertung 1 */}
            <div className="bg-gray-700 rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">⭐</span>
              </div>
              <p className="text-gray-200 text-lg mb-6 italic">
                "RentIt hat mir geholfen, mein Camping-Equipment zu vermieten und dabei noch Geld zu verdienen. 
                Die Plattform ist super benutzerfreundlich!"
              </p>
              <div className="text-center">
                <p className="font-semibold text-white">Sarah M.</p>
                <p className="text-gray-400 text-sm">Camping-Enthusiastin</p>
                <div className="flex justify-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Kundenbewertung 2 */}
            <div className="bg-gray-700 rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🔧</span>
              </div>
              <p className="text-gray-200 text-lg mb-6 italic">
                "Als Handwerker brauche ich nicht immer alle Werkzeuge. Mit RentIt kann ich genau das mieten, 
                was ich für ein Projekt benötige. Spart Geld und Lagerplatz!"
              </p>
              <div className="text-center">
                <p className="font-semibold text-white">Michael K.</p>
                <p className="text-gray-400 text-sm">Handwerker</p>
                <div className="flex justify-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Kundenbewertung 3 */}
            <div className="bg-gray-700 rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🎉</span>
              </div>
              <p className="text-gray-200 text-lg mb-6 italic">
                "Für unsere Hochzeit haben wir über RentIt alle Party-Utensilien gemietet. 
                Perfekter Service und alles war pünktlich da!"
              </p>
              <div className="text-center">
                <p className="font-semibold text-white">Lisa & Tom</p>
                <p className="text-gray-400 text-sm">Frisch verheiratet</p>
                <div className="flex justify-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impressum */}
      <div className="bg-gray-950 py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Impressum</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-300">
              {/* Angaben gemäß § 5 TMG */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Angaben gemäß § 5 TMG</h3>
                <div className="space-y-2">
                  <p><strong>RentIt GmbH</strong></p>
                  <p>Musterstraße 123</p>
                  <p>10115 Berlin</p>
                  <p>Deutschland</p>
                  <br />
                  <p><strong>Vertreten durch:</strong></p>
                  <p>Max Mustermann (Geschäftsführer)</p>
                  <br />
                  <p><strong>Kontakt:</strong></p>
                  <p>Telefon: +49 (0) 30 12345678</p>
                  <p>E-Mail: info@rentit.de</p>
                </div>
              </div>

              {/* Rechtliche Informationen */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Rechtliche Informationen</h3>
                <div className="space-y-2">
                  <p><strong>Registereintrag:</strong></p>
                  <p>Eintragung im Handelsregister</p>
                  <p>Registergericht: Amtsgericht Berlin-Charlottenburg</p>
                  <p>Registernummer: HRB 123456</p>
                  <br />
                  <p><strong>Umsatzsteuer-ID:</strong></p>
                  <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:</p>
                  <p>DE123456789</p>
                  <br />
                  <p><strong>Aufsichtsbehörde:</strong></p>
                  <p>Zuständige Aufsichtsbehörde: IHK Berlin</p>
                </div>
              </div>
            </div>

            {/* Haftungsausschluss */}
            <div className="mt-8 pt-8 border-t border-gray-800">
              <h3 className="text-lg font-semibold text-white mb-4">Haftungsausschluss</h3>
              <div className="text-sm text-gray-300 space-y-3">
                <p>
                  <strong>Haftung für Inhalte:</strong> Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. 
                  Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
                </p>
                <p>
                  <strong>Haftung für Links:</strong> Unser Angebot enthält Links zu externen Webseiten Dritter, 
                  auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
                </p>
                <p>
                  <strong>Urheberrecht:</strong> Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten 
                  unterliegen dem deutschen Urheberrecht.
                </p>
              </div>
            </div>

            {/* Datenschutz */}
            <div className="mt-8 pt-8 border-t border-gray-800">
              <h3 className="text-lg font-semibold text-white mb-4">Datenschutz</h3>
              <p className="text-sm text-gray-300">
                Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. 
                Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder E-Mail-Adressen) erhoben werden, 
                erfolgt dies, soweit möglich, stets auf freiwilliger Basis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-8 text-center text-gray-400">
        <div className="container-custom">
          <p>&copy; 2024 RentIt GmbH. Alle Rechte vorbehalten.</p>
          <p className="text-sm mt-2">
            Einfach. Schnell. Zuverlässig.
          </p>
        </div>
      </div>
    </footer>
  )
}
