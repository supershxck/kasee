import SwiftUI

// MARK: - View Extensions

extension View {
    /// Apply a modifier conditionally
    @ViewBuilder
    func `if`<Content: View>(_ condition: Bool, transform: (Self) -> Content) -> some View {
        if condition {
            transform(self)
        } else {
            self
        }
    }

    /// Fade-in animation on appear
    func fadeInOnAppear(delay: Double = 0) -> some View {
        modifier(FadeInModifier(delay: delay))
    }
}

struct FadeInModifier: ViewModifier {
    let delay: Double
    @State private var opacity: Double = 0
    @State private var offset: CGFloat = 10

    func body(content: Content) -> some View {
        content
            .opacity(opacity)
            .offset(y: offset)
            .onAppear {
                withAnimation(.easeOut(duration: 0.4).delay(delay)) {
                    opacity = 1
                    offset = 0
                }
            }
    }
}

// MARK: - Date Extensions

extension Date {
    var shortFormatted: String {
        let formatter = DateFormatter()
        formatter.dateFormat = "MMM d, yyyy"
        return formatter.string(from: self)
    }

    var relativeFormatted: String {
        let formatter = RelativeDateTimeFormatter()
        formatter.unitsStyle = .short
        return formatter.localizedString(for: self, relativeTo: Date())
    }
}

// MARK: - String Extensions

extension String {
    /// Fuzzy match — checks if all characters appear in order
    func fuzzyMatch(_ query: String) -> Bool {
        guard !query.isEmpty else { return true }
        let lowSelf = self.lowercased()
        let lowQuery = query.lowercased()
        var selfIndex = lowSelf.startIndex
        var queryIndex = lowQuery.startIndex

        while selfIndex < lowSelf.endIndex && queryIndex < lowQuery.endIndex {
            if lowSelf[selfIndex] == lowQuery[queryIndex] {
                queryIndex = lowQuery.index(after: queryIndex)
            }
            selfIndex = lowSelf.index(after: selfIndex)
        }
        return queryIndex == lowQuery.endIndex
    }
}

// MARK: - Numeric Formatting

extension Int {
    var ratingColor: Color {
        switch self {
        case 95...100: return .gold
        case 90..<95: return .accent
        case 85..<90: return .textMuted
        default: return .textDim
        }
    }
}

extension Double {
    var priceFormatted: String {
        "$\(String(format: "%.0f", self))"
    }
}
