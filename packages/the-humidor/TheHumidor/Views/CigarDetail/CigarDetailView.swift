import SwiftUI
import SwiftData

struct CigarDetailView: View {
    let cigar: Cigar
    @Environment(\.modelContext) private var modelContext
    @State private var showAddedToHumidor = false

    private var pairings: [Pairing] {
        PairingDatabase.pairings(for: cigar.strength)
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 20) {
                // Hero
                VStack(spacing: 8) {
                    // Placeholder for band image
                    RoundedRectangle(cornerRadius: 16)
                        .fill(Color.cardBorder)
                        .frame(width: 80, height: 80)
                        .overlay(
                            Text(cigar.brand.prefix(1))
                                .font(AppFont.display(36, weight: .semibold))
                                .foregroundColor(.accent)
                        )

                    Text(cigar.name)
                        .font(AppFont.display(22))
                        .foregroundColor(.textPrimary)
                        .multilineTextAlignment(.center)

                    Text("\(cigar.brand) · \(cigar.origin)")
                        .font(AppFont.body(13))
                        .foregroundColor(.textMuted)

                    Text(cigar.vitola)
                        .font(AppFont.body(12))
                        .foregroundColor(.textDim)

                    HStack(spacing: 16) {
                        StrengthMeterView(strength: cigar.strength)
                        if let price = cigar.price {
                            Text("$\(String(format: "%.0f", price))")
                                .font(AppFont.body(12))
                                .foregroundColor(.gold)
                        }
                    }
                }
                .padding(.top, 8)

                // Radar Chart
                HStack {
                    Spacer()
                    RadarChartView(profile: cigar.flavorProfile, size: 200)
                    Spacer()
                }

                // Construction
                VStack(alignment: .leading, spacing: 0) {
                    Text("Construction")
                        .font(AppFont.display(14))
                        .foregroundColor(.textPrimary)
                        .padding(.bottom, 10)

                    ForEach([
                        ("Wrapper", cigar.wrapper),
                        ("Binder", cigar.binder),
                        ("Filler", cigar.filler),
                        ("Origin", cigar.origin),
                        ("Shape", cigar.shape.rawValue),
                        ("Ring Gauge", "\(cigar.ringGauge)"),
                        ("Length", String(format: "%.1f\"", cigar.length)),
                    ], id: \.0) { label, value in
                        HStack {
                            Text(label)
                                .font(AppFont.body(12))
                                .foregroundColor(.textDim)
                            Spacer()
                            Text(value)
                                .font(AppFont.body(12))
                                .foregroundColor(.textPrimary)
                        }
                        .padding(.vertical, 6)
                        .overlay(alignment: .bottom) {
                            Divider().opacity(0.2)
                        }
                    }
                }
                .cardStyle()

                // Tasting Notes
                VStack(alignment: .leading, spacing: 8) {
                    Text("Tasting Notes")
                        .font(AppFont.display(14))
                        .foregroundColor(.textPrimary)

                    Text(cigar.tastingNotes)
                        .font(AppFont.body(13))
                        .foregroundColor(.textMuted)
                        .lineSpacing(4)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .cardStyle()

                // Pairings
                VStack(alignment: .leading, spacing: 10) {
                    Text("Suggested Pairings")
                        .font(AppFont.display(14))
                        .foregroundColor(.textPrimary)

                    ForEach(pairings) { pairing in
                        VStack(alignment: .leading, spacing: 3) {
                            HStack {
                                Text(pairing.category.rawValue.uppercased())
                                    .font(AppFont.mono(11))
                                    .foregroundColor(.accent)
                                Spacer()
                                Text(pairing.item)
                                    .font(AppFont.body(13))
                                    .foregroundColor(.textPrimary)
                            }
                            Text(pairing.rationale)
                                .font(AppFont.body(11))
                                .foregroundColor(.textDim)
                        }
                        .padding(.vertical, 6)
                        .overlay(alignment: .bottom) {
                            Divider().opacity(0.15)
                        }
                    }
                }
                .cardStyle()

                // Add to Humidor
                Button {
                    addToHumidor()
                } label: {
                    Text(showAddedToHumidor ? "Added ✓" : "Add to Humidor")
                        .font(AppFont.body(15, weight: .semibold))
                        .foregroundColor(.background)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 14)
                        .background(showAddedToHumidor ? Color.leaf : Color.accent)
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                }
                .disabled(showAddedToHumidor)
                .animation(.easeInOut, value: showAddedToHumidor)
            }
            .padding(.horizontal, Layout.screenPadding)
            .padding(.bottom, 40)
        }
        .background(Color.background)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                if let rating = cigar.rating {
                    HStack(spacing: 2) {
                        Text("\(rating)")
                            .font(AppFont.display(16))
                            .foregroundColor(.gold)
                        Text("/100")
                            .font(AppFont.body(10))
                            .foregroundColor(.textDim)
                    }
                }
            }
        }
    }

    private func addToHumidor() {
        let entry = HumidorEntry(cigar: cigar)
        modelContext.insert(entry)
        withAnimation { showAddedToHumidor = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
            withAnimation { showAddedToHumidor = false }
        }
    }
}
