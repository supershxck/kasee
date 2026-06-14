import SwiftUI
import SwiftData

struct EncyclopediaView: View {
    @Binding var navigationPath: NavigationPath
    @Query(sort: \Cigar.rating, order: .reverse) private var cigars: [Cigar]

    @State private var searchText = ""
    @State private var selectedStrength: Strength? = nil

    private var filteredCigars: [Cigar] {
        cigars.filter { cigar in
            let matchesStrength = selectedStrength == nil || cigar.strength == selectedStrength
            let matchesSearch = searchText.isEmpty ||
                cigar.name.localizedCaseInsensitiveContains(searchText) ||
                cigar.brand.localizedCaseInsensitiveContains(searchText) ||
                cigar.origin.localizedCaseInsensitiveContains(searchText)
            return matchesStrength && matchesSearch
        }
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("Encyclopedia")
                    .font(AppFont.display(22))
                    .foregroundColor(.textPrimary)

                // Search
                HStack(spacing: 8) {
                    Image(systemName: "magnifyingglass")
                        .foregroundColor(.textDim)
                    TextField("Search cigars, brands...", text: $searchText)
                        .font(AppFont.body(14))
                        .foregroundColor(.textPrimary)
                }
                .padding(12)
                .background(Color.surface)
                .clipShape(RoundedRectangle(cornerRadius: 12))
                .overlay(
                    RoundedRectangle(cornerRadius: 12)
                        .stroke(Color.cardBorder, lineWidth: 1)
                )

                // Strength filters
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        FilterChip(label: "All", isSelected: selectedStrength == nil) {
                            selectedStrength = nil
                        }
                        ForEach(Strength.allCases, id: \.self) { strength in
                            FilterChip(
                                label: strength.rawValue,
                                isSelected: selectedStrength == strength
                            ) {
                                selectedStrength = strength
                            }
                        }
                    }
                }

                // Results
                if filteredCigars.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "magnifyingglass")
                            .font(.system(size: 32))
                            .foregroundColor(.textDim)
                        Text("No cigars found")
                            .font(AppFont.body(14))
                            .foregroundColor(.textDim)
                        if cigars.isEmpty {
                            Text("The encyclopedia populates from the seed database on first launch.")
                                .font(AppFont.body(12))
                                .foregroundColor(.textDim)
                                .multilineTextAlignment(.center)
                        }
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 60)
                } else {
                    LazyVStack(spacing: Layout.cardSpacing) {
                        ForEach(filteredCigars) { cigar in
                            Button {
                                navigationPath.append(cigar)
                            } label: {
                                CigarRowView(cigar: cigar)
                            }
                            .buttonStyle(.plain)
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

// MARK: - Filter Chip

struct FilterChip: View {
    let label: String
    let isSelected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(label)
                .font(AppFont.body(12, weight: isSelected ? .semibold : .regular))
                .foregroundColor(isSelected ? .background : .textMuted)
                .padding(.horizontal, 14)
                .padding(.vertical, 6)
                .background(isSelected ? Color.accent : Color.surface)
                .clipShape(Capsule())
                .overlay(
                    Capsule()
                        .stroke(isSelected ? Color.accent : Color.cardBorder, lineWidth: 1)
                )
        }
        .buttonStyle(.plain)
    }
}
