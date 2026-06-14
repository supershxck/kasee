import Foundation
import SwiftData

// MARK: - Cigar Model

@Model
final class Cigar: Hashable {
    var id: UUID
    var name: String
    var brand: String
    var origin: String
    var wrapper: String
    var binder: String
    var filler: String
    var strength: Strength
    var ringGauge: Int
    var length: Double // inches
    var shape: Shape
    var price: Double?
    var rating: Int? // 0-100
    var tastingNotes: String
    var imageURL: String?

    // Flavor radar values (0-10)
    var flavorEarth: Int
    var flavorSpice: Int
    var flavorSweet: Int
    var flavorWood: Int
    var flavorCream: Int
    var flavorPepper: Int

    var flavorProfile: FlavorProfile {
        FlavorProfile(
            earth: flavorEarth,
            spice: flavorSpice,
            sweet: flavorSweet,
            wood: flavorWood,
            cream: flavorCream,
            pepper: flavorPepper
        )
    }

    var vitola: String {
        "\(shape.rawValue) · \(String(format: "%.1f", length))\" × \(ringGauge)rg"
    }

    init(
        name: String,
        brand: String,
        origin: String,
        wrapper: String,
        binder: String,
        filler: String,
        strength: Strength,
        ringGauge: Int,
        length: Double,
        shape: Shape,
        price: Double? = nil,
        rating: Int? = nil,
        tastingNotes: String = "",
        flavorEarth: Int = 5,
        flavorSpice: Int = 5,
        flavorSweet: Int = 5,
        flavorWood: Int = 5,
        flavorCream: Int = 5,
        flavorPepper: Int = 5
    ) {
        self.id = UUID()
        self.name = name
        self.brand = brand
        self.origin = origin
        self.wrapper = wrapper
        self.binder = binder
        self.filler = filler
        self.strength = strength
        self.ringGauge = ringGauge
        self.length = length
        self.shape = shape
        self.price = price
        self.rating = rating
        self.tastingNotes = tastingNotes
        self.flavorEarth = flavorEarth
        self.flavorSpice = flavorSpice
        self.flavorSweet = flavorSweet
        self.flavorWood = flavorWood
        self.flavorCream = flavorCream
        self.flavorPepper = flavorPepper
    }
}

// MARK: - Enums

enum Strength: String, Codable, CaseIterable {
    case mild = "Mild"
    case mildMedium = "Mild-Medium"
    case medium = "Medium"
    case mediumFull = "Medium-Full"
    case full = "Full"

    var index: Int {
        switch self {
        case .mild: return 0
        case .mildMedium: return 1
        case .medium: return 2
        case .mediumFull: return 3
        case .full: return 4
        }
    }
}

enum Shape: String, Codable, CaseIterable {
    case robusto = "Robusto"
    case toro = "Toro"
    case torpedo = "Torpedo"
    case churchill = "Churchill"
    case corona = "Corona"
    case lancero = "Lancero"
    case figurado = "Figurado"
    case gordo = "Gordo"
    case petitRobusto = "Petit Robusto"
    case lonsdale = "Lonsdale"
    case belicoso = "Belicoso"
    case perfecto = "Perfecto"
}

// MARK: - Flavor Profile (value type for charts)

struct FlavorProfile: Equatable {
    let earth: Int
    let spice: Int
    let sweet: Int
    let wood: Int
    let cream: Int
    let pepper: Int

    var axes: [(label: String, value: Int)] {
        [
            ("Earth", earth),
            ("Spice", spice),
            ("Sweet", sweet),
            ("Wood", wood),
            ("Cream", cream),
            ("Pepper", pepper),
        ]
    }
}

// MARK: - Region

struct CigarRegion: Identifiable, Hashable {
    let id = UUID()
    let name: String
    let flag: String
    let description: String
    let notableWrappers: [String]

    static let all: [CigarRegion] = [
        CigarRegion(
            name: "Nicaragua",
            flag: "🇳🇮",
            description: "Bold, complex, earthy. The modern powerhouse of premium cigars.",
            notableWrappers: ["Habano", "Corojo", "Criollo"]
        ),
        CigarRegion(
            name: "Dominican Republic",
            flag: "🇩🇴",
            description: "Smooth, refined, balanced. Home to legacy houses like Fuente and Davidoff.",
            notableWrappers: ["Piloto Cubano", "Olor", "San Vicente"]
        ),
        CigarRegion(
            name: "Cuba",
            flag: "🇨🇺",
            description: "The origin. Legendary terroir, government-controlled production.",
            notableWrappers: ["Corojo", "Criollo"]
        ),
        CigarRegion(
            name: "Honduras",
            flag: "🇭🇳",
            description: "Rich, spicy, versatile. Jamastran Valley is world-class tobacco country.",
            notableWrappers: ["Honduran", "Jamastran"]
        ),
        CigarRegion(
            name: "Ecuador",
            flag: "🇪🇨",
            description: "Cloud-grown wrappers. Overcast skies produce thin, oily, flavorful leaf.",
            notableWrappers: ["Connecticut Shade", "Habano", "Sumatra"]
        ),
        CigarRegion(
            name: "Mexico",
            flag: "🇲🇽",
            description: "San Andrés Valley maduro wrappers. Dark, sweet, chocolatey.",
            notableWrappers: ["San Andrés Maduro", "Negro"]
        ),
    ]
}
