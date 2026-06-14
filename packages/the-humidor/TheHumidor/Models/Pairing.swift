import Foundation

struct Pairing: Identifiable {
    let id = UUID()
    let category: Category
    let item: String
    let rationale: String
    let strengths: [Strength] // which cigar strengths this pairs with

    enum Category: String, CaseIterable {
        case whiskey = "Whiskey"
        case rum = "Rum"
        case coffee = "Coffee"
        case beer = "Beer"
        case wine = "Wine"
        case food = "Food"
        case nonAlcoholic = "Non-Alcoholic"

        var icon: String {
            switch self {
            case .whiskey: return "wineglass"
            case .rum: return "mug"
            case .coffee: return "cup.and.saucer"
            case .beer: return "mug.fill"
            case .wine: return "wineglass.fill"
            case .food: return "fork.knife"
            case .nonAlcoholic: return "drop"
            }
        }
    }
}

// MARK: - Pairing Database

struct PairingDatabase {
    static let all: [Pairing] = [
        // Mild / Mild-Medium
        Pairing(category: .whiskey, item: "Glenlivet 12", rationale: "Honey and vanilla complement cream and light cedar.", strengths: [.mild, .mildMedium]),
        Pairing(category: .coffee, item: "Ethiopian Yirgacheffe", rationale: "Bright floral acidity lifts delicate wrapper flavors.", strengths: [.mild, .mildMedium]),
        Pairing(category: .beer, item: "Belgian Witbier", rationale: "Citrus and coriander won't overpower mild leaf.", strengths: [.mild, .mildMedium]),
        Pairing(category: .food, item: "Aged Gouda", rationale: "Nutty sweetness mirrors Connecticut shade wrapper.", strengths: [.mild, .mildMedium, .medium]),

        // Medium
        Pairing(category: .whiskey, item: "Woodford Reserve", rationale: "Caramel depth meets cedar and leather.", strengths: [.medium, .mediumFull]),
        Pairing(category: .rum, item: "Ron Zacapa 23", rationale: "Toffee and dried fruit harmonize with toasted tobacco.", strengths: [.medium, .mediumFull]),
        Pairing(category: .coffee, item: "Colombian Supremo", rationale: "Chocolate body and balanced acidity match mid-strength cigars.", strengths: [.medium]),
        Pairing(category: .food, item: "Dark Chocolate 70%", rationale: "Cocoa amplifies maduro wrapper's natural sweetness.", strengths: [.medium, .mediumFull]),
        Pairing(category: .wine, item: "Malbec", rationale: "Plummy depth and soft tannins stand up to medium body.", strengths: [.medium, .mediumFull]),

        // Full
        Pairing(category: .whiskey, item: "Lagavulin 16", rationale: "Peat and brine match full-bodied ligero power.", strengths: [.mediumFull, .full]),
        Pairing(category: .rum, item: "Diplomatico Reserva Exclusiva", rationale: "Dense sweetness counterbalances pepper and earth.", strengths: [.full]),
        Pairing(category: .coffee, item: "Sumatra Mandheling", rationale: "Earthy, low-acid body mirrors Nicaraguan filler.", strengths: [.mediumFull, .full]),
        Pairing(category: .beer, item: "Imperial Stout", rationale: "Roasted malt intensity won't be crushed by full strength.", strengths: [.full]),
        Pairing(category: .food, item: "Aged Manchego", rationale: "Sharp tang and crystalline texture balance pepper.", strengths: [.mediumFull, .full]),
        Pairing(category: .nonAlcoholic, item: "Sparkling Water w/ Lime", rationale: "Palate cleanser between draws — lets complexity reset.", strengths: Strength.allCases),
    ]

    static func pairings(for strength: Strength) -> [Pairing] {
        all.filter { $0.strengths.contains(strength) }
    }

    static func pairings(for category: Pairing.Category) -> [Pairing] {
        all.filter { $0.category == category }
    }
}
