# Testing The Humidor iOS App

## Prerequisites
1. **macOS** with Xcode 15+ installed
2. **iOS 17.0+ Simulator** or physical iPhone
3. **Apple Developer Account** (free works for simulator; paid required for device testing)

## Build Steps

### 1. Create Xcode Project
```bash
cd /Users/pskou/Downloads/TheHumidor
```

Open Xcode → File → New → Project → **iOS App**
- **Product Name**: TheHumidor
- **Team**: Your Apple ID
- **Organization Identifier**: com.yourname (e.g., com.peter.thehumidor)
- **Interface**: SwiftUI
- **Language**: Swift
- **Storage**: SwiftData

### 2. Import Source Files
1. In Finder, select all files inside `/Users/pskou/Downloads/TheHumidor/TheHumidor/`
2. Drag into Xcode project navigator (check "Copy items if needed" and "Create groups")
3. Ensure fonts in `Resources/Fonts/` are added to target

### 3. Configure Signing
- Select project → Targets → TheHumidor → **Signing & Capabilities**
- Set your **Team**
- Bundle Identifier: `com.yourname.thehumidor`

### 4. Build & Run
- Select **iPhone 15 Pro** simulator (or your device)
- Press **⌘R** or click ▶️ Run

## Testing Checklist

### Seed Data (Encyclopedia)
- [ ] App launches without crash
- [ ] Encyclopedia tab shows 75+ cigars
- [ ] Search works (try "Padrón", "Cohiba", "Opus")
- [ ] Filters work (Origin, Strength, Wrapper)
- [ ] Cigar detail shows flavor radar chart

### Scanner (Camera)
- [ ] Scanner tab requests camera permission
- [ ] Live preview appears after granting permission
- [ ] "Scan Cigar Band" button captures frame
- [ ] Vision OCR extracts text
- [ ] Matching logic finds cigars from encyclopedia
- [ ] Result card displays matched cigar with actions

### Humidor & Journal
- [ ] Add cigars to humidor from detail view
- [ ] Humidor shows collection with stats
- [ ] Create journal entries with ratings
- [ ] Journal history persists across launches

## Quick Test Commands
```bash
# Clean build folder (if issues occur)
⌘+Shift+K in Xcode

# Reset simulator
Device → Erase All Content and Settings

# Check console logs
View → Debug Area → Activate Console
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Fonts not loading | Check `Info.plist` → `UIAppFonts` array |
| Camera black | Simulator doesn't support camera; use real device |
| SwiftData errors | Delete app from simulator, rebuild |
| Signing errors | Set valid Team in Signing & Capabilities |

## Device Testing (Physical iPhone)
1. Connect iPhone via USB
2. Trust this computer on device
3. Select your iPhone in Xcode target dropdown
4. Build (⌘B) then Run (⌘R)
5. Camera scanner will work on device (not simulator)
