import Foundation
import SwiftData

@Model
final class JournalEntry {
    var id: UUID
    var cigar: Cigar?
    var cigarName: String // fallback if cigar not in DB
    var date: Date
    var rating: Int // 0-100
    var pairedWith: String
    var notes: String
    var location: String
    var occasion: String
    var wouldSmokeAgain: Bool
    var burnQuality: BurnQuality
    var drawQuality: DrawQuality

    // Flavor impression (quick rating 1-5)
    var impressionStrength: Int
    var impressionComplexity: Int
    var impressionBalance: Int

    init(
        cigar: Cigar? = nil,
        cigarName: String,
        rating: Int = 80,
        pairedWith: String = "",
        notes: String = "",
        location: String = "",
        occasion: String = "",
        wouldSmokeAgain: Bool = true,
        burnQuality: BurnQuality = .good,
        drawQuality: DrawQuality = .good,
        impressionStrength: Int = 3,
        impressionComplexity: Int = 3,
        impressionBalance: Int = 3
    ) {
        self.id = UUID()
        self.cigar = cigar
        self.cigarName = cigarName
        self.date = Date()
        self.rating = rating
        self.pairedWith = pairedWith
        self.notes = notes
        self.location = location
        self.occasion = occasion
        self.wouldSmokeAgain = wouldSmokeAgain
        self.burnQuality = burnQuality
        self.drawQuality = drawQuality
        self.impressionStrength = impressionStrength
        self.impressionComplexity = impressionComplexity
        self.impressionBalance = impressionBalance
    }
}

enum BurnQuality: String, Codable, CaseIterable {
    case excellent = "Excellent"
    case good = "Good"
    case uneven = "Uneven"
    case poor = "Poor"

    var icon: String {
        switch self {
        case .excellent: return "flame.fill"
        case .good: return "flame"
        case .uneven: return "flame.circle"
        case .poor: return "flame.circle.fill"
        }
    }
}

enum DrawQuality: String, Codable, CaseIterable {
    case perfect = "Perfect"
    case good = "Good"
    case tight = "Tight"
    case loose = "Loose"
    case plugged = "Plugged"
}
