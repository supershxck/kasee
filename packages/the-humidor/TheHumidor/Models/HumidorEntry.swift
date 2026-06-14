import Foundation
import SwiftData

@Model
final class HumidorEntry {
    var id: UUID
    var cigar: Cigar?
    var quantity: Int
    var purchaseDate: Date?
    var purchasePrice: Double?
    var source: String? // shop name, online, gift, etc.
    var notes: String
    var dateAdded: Date

    init(
        cigar: Cigar,
        quantity: Int = 1,
        purchaseDate: Date? = nil,
        purchasePrice: Double? = nil,
        source: String? = nil,
        notes: String = ""
    ) {
        self.id = UUID()
        self.cigar = cigar
        self.quantity = quantity
        self.purchaseDate = purchaseDate
        self.purchasePrice = purchasePrice
        self.source = source
        self.notes = notes
        self.dateAdded = Date()
    }
}
