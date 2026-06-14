# The Humidor — Cigar Companion App

A native SwiftUI cigar companion app with band scanning, encyclopedia, humidor tracking, smoke journaling, and pairing suggestions.

## Architecture

```
TheHumidor/
├── App/
│   ├── TheHumidorApp.swift          # @main entry, SwiftData container
│   └── ContentView.swift            # Tab router, navigation stack
├── Models/
│   ├── Cigar.swift                  # Core model — SwiftData, flavor profile, enums
│   ├── HumidorEntry.swift           # Collection tracking with purchase metadata
│   ├── JournalEntry.swift           # Smoke session logs with burn/draw/impressions
│   └── Pairing.swift               # Drink/food pairings mapped to strength profiles
├── Views/
│   ├── Home/
│   │   └── HomeView.swift           # Dashboard — greeting, quick actions, daily pick, regions
│   ├── Scanner/
│   │   └── ScannerView.swift        # Camera viewfinder, scan animation, result card
│   ├── Encyclopedia/
│   │   └── EncyclopediaView.swift   # Searchable, filterable cigar catalog
│   ├── CigarDetail/
│   │   └── CigarDetailView.swift    # Full info — radar, construction, pairings, actions
│   ├── Humidor/
│   │   └── HumidorView.swift        # Collection with strength distribution stats
│   ├── Journal/
│   │   └── JournalView.swift        # Session logging with rich form, history list
│   └── Components/
│       ├── RadarChartView.swift      # Canvas-based flavor profile hexagon
│       ├── StrengthMeterView.swift   # 5-segment strength indicator
│       ├── SectionHeaderView.swift   # Reusable section header with optional action
│       └── CigarRowView.swift       # List row used across encyclopedia/humidor
├── ViewModels/
│   └── ScannerViewModel.swift       # Orchestrates camera → recognition → UI state
├── Services/
│   ├── CameraService.swift          # AVCaptureSession wrapper, photo capture
│   ├── BandRecognitionService.swift # Vision text extraction + fuzzy DB matching
│   └── SeedDataService.swift        # First-launch encyclopedia population
├── Utilities/
│   └── Theme.swift                  # Colors, typography, view modifiers, layout constants
├── Extensions/
│   └── Extensions.swift             # Date, String, View, numeric helpers
└── Resources/
    └── (fonts, assets — see setup)
```

## Tech Stack

| Layer          | Choice                | Rationale                                    |
|----------------|----------------------|----------------------------------------------|
| UI Framework   | SwiftUI              | Declarative, native iOS feel                 |
| Persistence    | SwiftData            | Apple-native, no dependencies, iCloud-ready  |
| Camera         | AVFoundation         | Full control over capture session            |
| Text OCR       | Vision               | On-device, no network required               |
| Image ML       | Core ML (future)     | On-device band classification                |
| Navigation     | NavigationStack      | iOS 16+ type-safe navigation                 |
| Min Target     | iOS 17.0             | SwiftData requires iOS 17                    |

## Setup

### 1. Create Xcode Project
- File → New → Project → App
- Product Name: `TheHumidor`
- Interface: SwiftUI, Storage: SwiftData
- Delete auto-generated files

### 2. Add Source Files
Drag the entire `TheHumidor/` folder contents into Xcode project navigator.

### 3. Add Fonts
Download from Google Fonts / JetBrains:
- **Playfair Display**: Regular, SemiBold, Italic
- **DM Sans**: Regular, Medium, SemiBold
- **JetBrains Mono**: Regular

Add `.ttf` files to project, ensure "Copy items if needed" is checked.
They're already declared in `Info.plist`.

### 4. Configure Signing
- Set your Team in Signing & Capabilities
- Bundle ID: `com.yourname.thehumidor`

### 5. Build & Run
- Select an iPhone 15 simulator or physical device
- `⌘R` to build

## Design Language

**Palette**: Dark/warm — stone blacks (#0C0A09), amber accents (#D97706), gold highlights (#F59E0B)
**Typography**: Playfair Display (serif display), DM Sans (body), JetBrains Mono (labels/technical)
**Feel**: Leather, cedar, smoke. Luxury reference app, not tech startup.

## Roadmap

### MVP (Current Scaffold)
- [x] SwiftData models with full cigar attributes
- [x] Tab-based navigation with custom tab bar
- [x] Radar chart flavor visualization
- [x] Cigar encyclopedia with search & filter
- [x] Cigar detail with construction, pairings
- [x] Humidor tracker with strength distribution
- [x] Journal with burn/draw quality, impressions
- [x] Camera service with AVCaptureSession
- [x] Band recognition via Vision text extraction
- [x] Seed data (10 premium cigars)

### v1.1 — Scanner Enhancement
- [ ] Live camera preview in scanner view
- [ ] Real-time band detection overlay (bounding box)
- [ ] Core ML image classifier trained on band dataset
- [ ] Server-side fallback (Claude Vision API)
- [ ] Manual search when scanner fails

### v1.2 — Content Expansion
- [ ] 200+ cigars in encyclopedia
- [ ] Remote JSON sync for encyclopedia updates
- [ ] Expanded pairing database
- [ ] Wrapper type educational content
- [ ] Shape/vitola guide with visual reference

### v1.3 — Social & Discovery
- [ ] Daily recommendation engine (based on journal history)
- [ ] Palate quiz to profile preferences
- [ ] Share journal entries / humidor stats
- [ ] Lounge/shop finder (MapKit integration)
- [ ] Barcode scanning (UPC lookup for retail boxes)

### v2.0 — Premium
- [ ] iCloud sync across devices
- [ ] Widget (daily pick, humidor count)
- [ ] Apple Watch companion (quick log)
- [ ] Premium tier ($4.99): advanced analytics, unlimited journal
- [ ] Aging tracker (rest dates, optimal smoke windows)
- [ ] Price tracking / deal alerts
