import SwiftUI
import SwiftData

struct HomeView: View {
    @Binding var navigationPath: NavigationPath
    @Binding var selectedTab: AppTab
    @Query private var humidorEntries: [HumidorEntry]
    @Query private var journalEntries: [JournalEntry]

    private var greeting: String {
        let hour = Calendar.current.component(.hour, from: Date())
        if hour < 12 { return "Good Morning" }
        if hour < 17 { return "Good Afternoon" }
        return "Good Evening"
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: Layout.sectionSpacing) {
                // Header
                VStack(alignment: .leading, spacing: 4) {
                    Text(greeting)
                        .font(AppFont.body(13))
                        .foregroundColor(.textDim)

                    HStack(spacing: 0) {
                        Text("The ")
                            .font(AppFont.display(28))
                            .foregroundColor(.textPrimary)
                        Text("Humidor")
                            .font(AppFont.displayItalic(28))
                            .foregroundColor(.accent)
                    }
                }

                // Quick Actions Grid
                LazyVGrid(columns: [
                    GridItem(.flexible(), spacing: 10),
                    GridItem(.flexible(), spacing: 10),
                ], spacing: 10) {
                    QuickActionCard(icon: "viewfinder", title: "Scan Band", subtitle: "Identify any cigar") {
                        selectedTab = .scan
                    }
                    QuickActionCard(icon: "cabinet", title: "My Humidor", subtitle: "\(humidorEntries.count) cigars") {
                        selectedTab = .humidor
                    }
                    QuickActionCard(icon: "book", title: "Journal", subtitle: "\(journalEntries.count) entries") {
                        selectedTab = .journal
                    }
                    QuickActionCard(icon: "wineglass", title: "Pairings", subtitle: "What to drink") {
                        selectedTab = .encyclopedia
                    }
                }

                // Daily Pick
                // TODO: Wire up daily recommendation engine
                SectionHeaderView(title: "Today's Pick", subtitle: "Curated for you")

                // Region Explorer
                SectionHeaderView(title: "Explore Regions", subtitle: "Terroir matters")

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(CigarRegion.all) { region in
                            RegionCard(region: region)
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

// MARK: - Quick Action Card

struct QuickActionCard: View {
    let icon: String
    let title: String
    let subtitle: String
    let action: () -> Void

    @State private var isPressed = false

    var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 6) {
                Image(systemName: icon)
                    .font(.system(size: 22))
                    .foregroundColor(.accent)

                Text(title)
                    .font(AppFont.body(14, weight: .semibold))
                    .foregroundColor(.textPrimary)

                Text(subtitle)
                    .font(AppFont.body(11))
                    .foregroundColor(.textDim)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .cardStyle()
        }
        .buttonStyle(.plain)
    }
}

// MARK: - Region Card

struct RegionCard: View {
    let region: CigarRegion

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(region.flag)
                .font(.system(size: 28))

            Text(region.name)
                .font(AppFont.body(13, weight: .semibold))
                .foregroundColor(.textPrimary)

            Text(region.description)
                .font(AppFont.body(11))
                .foregroundColor(.textDim)
                .lineLimit(2)
                .lineSpacing(2)
        }
        .frame(width: 130, alignment: .leading)
        .cardStyle(padding: 14)
    }
}
