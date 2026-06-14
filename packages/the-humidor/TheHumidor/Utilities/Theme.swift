import SwiftUI

// MARK: - Color Palette (Wine-inspired warm tones)

extension Color {
    // Core
    static let background = Color(hex: "1A1814")      // Dark warm brown-black
    static let surface = Color(hex: "2D2A26")        // Warm charcoal
    static let surfaceHover = Color(hex: "3D3934")    // Lighter warm gray
    static let cardBorder = Color(hex: "4A4540")      // Warm border

    // Accent (Wine/Cigar warm tones)
    static let accent = Color(hex: "C9A86C")          // Gold/amber
    static let accentDim = Color(hex: "8B7355")       // Muted gold
    static let accentGlow = Color(hex: "C9A86C").opacity(0.15)
    static let gold = Color(hex: "D4A574")            // Warm gold

    // Text
    static let textPrimary = Color(hex: "F5F0EB")     // Warm white
    static let textMuted = Color(hex: "A89B8C")       // Warm gray
    static let textDim = Color(hex: "6B5D4F")         // Dark warm gray

    // Semantic (Wine-inspired)
    static let ember = Color(hex: "B85450")           // Brick red
    static let smoke = Color(hex: "5C5346")           // Smoke gray
    static let leaf = Color(hex: "6B8E4E")            // Tobacco green
    static let cream = Color(hex: "F5F0E6")             // Cream
    static let wine = Color(hex: "722F37")            // Wine red

    // Hex initializer
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 6:
            (a, r, g, b) = (255, (int >> 16) & 0xFF, (int >> 8) & 0xFF, int & 0xFF)
        case 8:
            (a, r, g, b) = ((int >> 24) & 0xFF, (int >> 16) & 0xFF, (int >> 8) & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue: Double(b) / 255,
            opacity: Double(a) / 255
        )
    }
}

// MARK: - Typography

struct AppFont {
    // Display — Playfair Display (serif, luxury feel)
    static func display(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        switch weight {
        case .semibold, .bold:
            return .custom("PlayfairDisplay-SemiBold", size: size)
        default:
            return .custom("PlayfairDisplay-Regular", size: size)
        }
    }

    static func displayItalic(_ size: CGFloat) -> Font {
        .custom("PlayfairDisplay-Italic", size: size)
    }

    // Body — DM Sans (clean, modern)
    static func body(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        switch weight {
        case .medium:
            return .custom("DMSans-Medium", size: size)
        case .semibold, .bold:
            return .custom("DMSans-SemiBold", size: size)
        default:
            return .custom("DMSans-Regular", size: size)
        }
    }

    // Caption
    static func caption(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        switch weight {
        case .semibold, .bold:
            return .custom("DMSans-SemiBold", size: size)
        case .medium:
            return .custom("DMSans-Medium", size: size)
        default:
            return .custom("DMSans-Regular", size: size)
        }
    }

    // Mono — JetBrains Mono (labels, technical data)
    static func mono(_ size: CGFloat) -> Font {
        .custom("JetBrainsMono-Regular", size: size)
    }
}

// MARK: - View Modifiers

struct CardStyle: ViewModifier {
    var padding: CGFloat = 16

    func body(content: Content) -> some View {
        content
            .padding(padding)
            .background(Color.surface)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(
                RoundedRectangle(cornerRadius: 14)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
    }
}

struct AccentCardStyle: ViewModifier {
    func body(content: Content) -> some View {
        content
            .padding(16)
            .background(
                LinearGradient(
                    colors: [.surface, .accentGlow],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
            )
            .clipShape(RoundedRectangle(cornerRadius: 16))
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(Color.accentDim, lineWidth: 1)
            )
    }
}

extension View {
    func cardStyle(padding: CGFloat = 16) -> some View {
        modifier(CardStyle(padding: padding))
    }

    func accentCardStyle() -> some View {
        modifier(AccentCardStyle())
    }
}

// MARK: - Spacing & Layout Constants

enum Layout {
    static let screenPadding: CGFloat = 16
    static let cardSpacing: CGFloat = 10
    static let sectionSpacing: CGFloat = 24
    static let cornerRadius: CGFloat = 14
    static let smallCornerRadius: CGFloat = 10
}
