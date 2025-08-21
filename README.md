# RentIt - Marktplatz für Produktvermietung

Eine moderne, responsive React-Web-App für die Vermietung von Produkten aller Art. Von Camping-Ausrüstung bis Werkzeug - alles was du brauchst!

## 🚀 Features

- **Produktdurchsicht**: Alle verfügbaren Produkte in einer übersichtlichen Grid-Ansicht
- **Produkt erstellen**: Einfaches Formular zum Hinzufügen neuer Produkte
- **Detaillierte Produktansicht**: Vollständige Informationen zu jedem Produkt
- **Erweiterte Suche**: Nach Kategorie, Preis, Qualität und Verfügbarkeit filtern
- **Responsive Design**: Funktioniert perfekt auf Desktop und Mobile
- **Benutzerauthentifizierung**: Anmeldung, Registrierung und Profilverwaltung
- **Dashboard**: Übersicht über eigene Produkte und Aktivitäten
- **Moderne UI**: Schönes Design mit Tailwind CSS

## 🛠️ Technologie-Stack

- **Frontend**: React 18 mit TypeScript
- **Build Tool**: Vite 4
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Datenbank**: localStorage (mit Supabase-Integration vorbereitet)
- **Deployment**: Vercel-ready

## 📋 Voraussetzungen

- Node.js 18+ 
- npm oder yarn

## 🚀 Schnellstart

### 1. Repository klonen
```bash
git clone <repository-url>
cd rentit-marketplace
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Entwicklungsserver starten
```bash
npm run dev
```

### 4. Im Browser öffnen
Öffne [http://localhost:3000](http://localhost:3000) in deinem Browser.

## 🔧 Verfügbare Scripts

- `npm run dev` - Startet den Entwicklungsserver
- `npm run build` - Erstellt eine Produktions-Build
- `npm run preview` - Zeigt die Produktions-Build lokal an
- `npm run lint` - Führt ESLint aus

## 📁 Projektstruktur

```
rentit-marketplace/
├── src/                     # Quellcode
│   ├── components/          # React-Komponenten
│   │   ├── AuthProvider.tsx # Authentifizierung
│   │   ├── Header.tsx       # Navigation
│   │   ├── Footer.tsx       # Footer
│   │   ├── Navbar.tsx       # Mobile Navigation
│   │   └── ui/              # UI-Komponenten
│   ├── pages/               # Seiten-Komponenten
│   │   ├── HomePage.tsx     # Startseite
│   │   ├── BrowsePage.tsx   # Produktdurchsicht
│   │   ├── CreatePage.tsx   # Produkt erstellen
│   │   ├── ProductPage.tsx  # Produktdetails
│   │   ├── DashboardPage.tsx # Dashboard
│   │   ├── ProfilePage.tsx  # Profil
│   │   └── auth/            # Authentifizierungsseiten
│   ├── services/            # API-Services
│   │   └── api.ts           # Produkt-API
│   ├── types/               # TypeScript-Typen
│   │   └── product.ts       # Produkt-Interfaces
│   ├── App.tsx              # Haupt-App-Komponente
│   ├── main.tsx             # App-Einstiegspunkt
│   └── index.css            # Globale Styles
├── public/                  # Statische Dateien
├── index.html               # HTML-Einstiegspunkt
├── vite.config.ts           # Vite-Konfiguration
├── tailwind.config.js       # Tailwind-Konfiguration
├── tsconfig.json            # TypeScript-Konfiguration
└── package.json             # Abhängigkeiten
```

## 🎨 Design-System

### Farben
- **Primary**: Blau (#3b82f6)
- **Gray**: Verschiedene Grautöne
- **Success**: Grün (#10b981)
- **Error**: Rot (#ef4444)

### Komponenten
- **Buttons**: Verschiedene Varianten (primary, secondary, outline)
- **Cards**: Schatten und Hover-Effekte
- **Inputs**: Fokus-Ringe und Übergänge
- **Shadows**: Weiche Schatten für moderne Optik

## 🔐 Authentifizierung

Die App verwendet einen Mock-Authentifizierungsdienst für Demo-Zwecke. Für die Produktion kann einfach Supabase oder ein anderer Auth-Provider integriert werden.

## 📱 Responsive Design

- **Mobile First**: Optimiert für mobile Geräte
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly**: Große Touch-Targets für mobile Nutzung

## 🚀 Deployment

### Vercel (Empfohlen)
1. Verbinde dein GitHub-Repository mit Vercel
2. Vercel erkennt automatisch das Vite-Projekt
3. Deploy wird automatisch bei jedem Push ausgelöst

### Andere Plattformen
```bash
npm run build
```
Der Build-Ordner kann auf jede statische Hosting-Plattform hochgeladen werden.

## 🔮 Zukünftige Features

- **Supabase-Integration**: Echte Datenbank und Authentifizierung
- **Chat-System**: Kommunikation zwischen Mietern und Vermietern
- **Bewertungssystem**: Bewertungen und Reviews
- **Zahlungsabwicklung**: Sichere Online-Zahlungen
- **Push-Benachrichtigungen**: Echtzeit-Updates

## 🤝 Beitragen

1. Fork das Repository
2. Erstelle einen Feature-Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📄 Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert.

## 📞 Support

Bei Fragen oder Problemen erstelle bitte ein Issue im GitHub-Repository.

---

**Entwickelt mit ❤️ für die Sharing-Community**
