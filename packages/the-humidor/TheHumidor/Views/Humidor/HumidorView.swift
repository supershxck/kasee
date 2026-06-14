import SwiftUI
import SwiftData

struct HumidorView: View {
    @Binding var navigationPath: NavigationPath
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \HumidorEntry.dateAdded, order: .reverse) private var entries: [HumidorEntry]

    private var totalCigars: Int {
        entries.reduce(0) { $0 + $1.quantity }
    }

    private var strengthDistribution: [(String, Int)] {
        var counts: [String: Int] = [:]
        for entry in entries {
            if let cigar = entry.cigar {
                let key = cigar.strength.rawValue
                counts[key, default: 0] += entry.quantity
            }
        }
        return counts.sorted { $0.key < $1.key }
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: Layout.sectionSpacing) {
                // Header
                VStack(alignment: .leading, spacing: 2) {
                    Text("My Humidor")
                        .font(AppFont.display(22))
                        .foregroundColor(.textPrimary)

                    Text("\(totalCigars) cigar\(totalCigars == 1 ? "" : "s") in collection")
                        .font(AppFont.body(13))
                        .foregroundColor(.textDim)
                }

                if entries.isEmpty {
                    // Empty state
                    VStack(spacing: 12) {
                        Image(systemName: "cabinet")
                            .font(.system(size: 40, weight: .thin))
                            .foregroundColor(.textDim)

                        Text("Your humidor is empty")
                            .font(AppFont.body(14))
                            .foregroundColor(.textDim)

                        Text("Scan a band or browse the encyclopedia to add cigars")
                            .font(AppFont.body(12))
                            .foregroundColor(.textDim)
                            .multilineTextAlignment(.center)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 60)
                } else {
                    // Strength distribution
                    if !strengthDistribution.isEmpty {
                        HStack(spacing: 8) {
                            ForEach(strengthDistribution, id: \.0) { strength, count in
                                VStack(spacing: 4) {
                                    Text("\(count)")
                                        .font(AppFont.display(18))
                                        .foregroundColor(.accent)
                                    Text(strength)
                                        .font(AppFont.body(10))
                                        .foregroundColor(.textDim)
                                        .lineLimit(1)
                                        .minimumScaleFactor(0.8)
                                }
                                .frame(maxWidth: .infinity)
                                .cardStyle(padding: 10)
                            }
                        }
                    }

                    // Entries
                    LazyVStack(spacing: Layout.cardSpacing) {
                        ForEach(entries) { entry in
                            if let cigar = entry.cigar {
                                HStack(spacing: 12) {
                                    Button {
                                        navigationPath.append(cigar)
                                    } label: {
                                        CigarRowView(cigar: cigar)
                                    }
                                    .buttonStyle(.plain)
                                }
                                .swipeActions(edge: .trailing) {
                                    Button(role: .destructive) {
                                        withAnimation {
                                            modelContext.delete(entry)
                                        }
                                    } label: {
                                        Label("Remove", systemImage: "trash")
                                    }
                                }
                            }
                        }
                    }
                }
            }
            .padding(.horizontal, Layout.screenPadding)
            .padding(.bottom, 20)
        }
        .background(Color.background)
    }
}
