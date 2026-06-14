import SwiftUI

/// Learn tab - Educational hub for cigar knowledge (inspired by wine companion)
struct LearnView: View {
    var body: some View {
        ScrollView {
            VStack(spacing: 24) {
                // Header
                VStack(alignment: .leading, spacing: 8) {
                    Text("Learn")
                        .font(AppFont.display(34))
                        .foregroundColor(.textPrimary)

                    Text("Master the art of cigars")
                        .font(AppFont.body(16))
                        .foregroundColor(.textMuted)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.horizontal, 20)
                .padding(.top, 20)

                // Quick Tools Grid
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    LearnCard(
                        icon: "wineglass.fill",
                        title: "Pairings",
                        subtitle: "Drinks & foods",
                        color: .wine
                    )

                    LearnCard(
                        icon: "circle.grid.2x2",
                        title: "Flavor Wheel",
                        subtitle: "Tasting notes",
                        color: .accent
                    )

                    LearnCard(
                        icon: "globe.americas.fill",
                        title: "Origins",
                        subtitle: "Cigar regions",
                        color: .leaf
                    )

                    LearnCard(
                        icon: "flame.fill",
                        title: "Strength Guide",
                        subtitle: "Mild to full",
                        color: .ember
                    )
                }
                .padding(.horizontal, 20)

                // Getting Started Section
                VStack(alignment: .leading, spacing: 16) {
                    Text("Getting Started")
                        .font(AppFont.display(22))
                        .foregroundColor(.textPrimary)
                        .padding(.horizontal, 20)

                    VStack(spacing: 12) {
                        ArticleRow(
                            icon: "book.fill",
                            title: "Cigar Anatomy 101",
                            description: "Understand the parts of a cigar"
                        )

                        ArticleRow(
                            icon: "scissors",
                            title: "How to Cut & Light",
                            description: "Proper techniques for beginners"
                        )

                        ArticleRow(
                            icon: "wind",
                            title: "Smoking Technique",
                            description: "Draw, pace, and enjoyment"
                        )

                        ArticleRow(
                            icon: "archivebox.fill",
                            title: "Storage & Aging",
                            description: "Keep your cigars fresh"
                        )
                    }
                    .padding(.horizontal, 20)
                }

                // Cigar Shapes Guide
                VStack(alignment: .leading, spacing: 16) {
                    Text("Cigar Shapes")
                        .font(AppFont.display(22))
                        .foregroundColor(.textPrimary)
                        .padding(.horizontal, 20)

                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 12) {
                            ShapeCard(name: "Robusto", size: "5\" × 50", description: "Most popular")
                            ShapeCard(name: "Toro", size: "6\" × 52", description: "Longer smoke")
                            ShapeCard(name: "Churchill", size: "7\" × 48", description: "Classic")
                            ShapeCard(name: "Corona", size: "5.5\" × 42", description: "Traditional")
                            ShapeCard(name: "Figurado", size: "Varies", description: "Unique shapes")
                        }
                        .padding(.horizontal, 20)
                    }
                }

                Spacer(minLength: 100)
            }
        }
        .background(Color.background)
    }
}

// MARK: - Supporting Views

struct LearnCard: View {
    let icon: String
    let title: String
    let subtitle: String
    let color: Color

    var body: some View {
        Button(action: {}) {
            VStack(alignment: .leading, spacing: 12) {
                Image(systemName: icon)
                    .font(.system(size: 28))
                    .foregroundColor(color)

                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(AppFont.body(16, weight: .semibold))
                        .foregroundColor(.textPrimary)

                    Text(subtitle)
                        .font(AppFont.caption(12))
                        .foregroundColor(.textMuted)
                }

                Spacer()
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background(Color.surface)
            .clipShape(RoundedRectangle(cornerRadius: 16))
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
        }
    }
}

struct ArticleRow: View {
    let icon: String
    let title: String
    let description: String

    var body: some View {
        Button(action: {}) {
            HStack(spacing: 16) {
                Image(systemName: icon)
                    .font(.system(size: 20))
                    .foregroundColor(.accent)
                    .frame(width: 44, height: 44)
                    .background(Color.surfaceHover)
                    .clipShape(RoundedRectangle(cornerRadius: 12))

                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(AppFont.body(16, weight: .medium))
                        .foregroundColor(.textPrimary)

                    Text(description)
                        .font(AppFont.caption(13))
                        .foregroundColor(.textMuted)
                }

                Spacer()

                Image(systemName: "chevron.right")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundColor(.textDim)
            }
            .padding(16)
            .background(Color.surface)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .overlay(
                RoundedRectangle(cornerRadius: 14)
                    .stroke(Color.cardBorder, lineWidth: 1)
            )
        }
    }
}

struct ShapeCard: View {
    let name: String
    let size: String
    let description: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            RoundedRectangle(cornerRadius: 8)
                .fill(Color.surfaceHover)
                .frame(width: 80, height: 100)
                .overlay(
                    Image(systemName: "cylinder.fill")
                        .font(.system(size: 40))
                        .foregroundColor(.accent.opacity(0.3))
                )

            Text(name)
                .font(AppFont.body(15, weight: .semibold))
                .foregroundColor(.textPrimary)

            Text(size)
                .font(AppFont.mono(12))
                .foregroundColor(.accent)

            Text(description)
                .font(AppFont.caption(11))
                .foregroundColor(.textMuted)
        }
        .frame(width: 120)
        .padding(12)
        .background(Color.surface)
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(Color.cardBorder, lineWidth: 1)
        )
    }
}

#Preview {
    LearnView()
}
