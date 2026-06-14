import SwiftUI
import SwiftData

// MARK: - Tab Definition
enum AppTab: String, CaseIterable {
    case home = "Home"
    case scan = "Scan"
    case library = "Library"
    case humidor = "Humidor"
    case learn = "Learn"

    var icon: String {
        switch self {
        case .home: return "house.fill"
        case .scan: return "camera.viewfinder"
        case .library: return "books.vertical.fill"
        case .humidor: return "archivebox.fill"
        case .learn: return "graduationcap.fill"
        }
    }
}

// MARK: - Main Content View
struct ContentView: View {
    @State private var selectedTab: AppTab = .home
    @State private var navigationPath = NavigationPath()
    @Environment(\.modelContext) private var modelContext

    var body: some View {
        NavigationStack(path: $navigationPath) {
            ZStack {
                // Background
                Color.background.ignoresSafeArea()

                // Main content based on tab
                Group {
                    switch selectedTab {
                    case .home:
                        HomeView(navigationPath: $navigationPath, selectedTab: $selectedTab)
                    case .scan:
                        ScannerView()
                    case .library:
                        EncyclopediaView(navigationPath: $navigationPath)
                    case .humidor:
                        HumidorView(navigationPath: $navigationPath)
                    case .learn:
                        LearnView()
                    }
                }

                // Bottom Tab Bar
                VStack {
                    Spacer()
                    CustomTabBar(selectedTab: $selectedTab)
                }
            }
            .navigationDestination(for: Cigar.self) { cigar in
                CigarDetailView(cigar: cigar)
            }
            .navigationDestination(for: Route.self) { route in
                switch route {
                case .pairings:
                    PairingGuideView()
                case .flavorWheel:
                    FlavorWheelView()
                case .origins:
                    OriginsView()
                case .strengthGuide:
                    StrengthGuideView()
                }
            }
        }
        .preferredColorScheme(.dark)
        .tint(Color.accent)
        .task {
            SeedDataService.seedIfNeeded(modelContext: modelContext)
        }
    }
}

// MARK: - Navigation Routes
enum Route: Hashable {
    case pairings
    case flavorWheel
    case origins
    case strengthGuide
}

// MARK: - Custom Tab Bar
struct CustomTabBar: View {
    @Binding var selectedTab: AppTab

    var body: some View {
        HStack(spacing: 0) {
            ForEach(AppTab.allCases, id: \.self) { tab in
                Button {
                    withAnimation(.easeInOut(duration: 0.2)) {
                        selectedTab = tab
                    }
                } label: {
                    VStack(spacing: 4) {
                        Image(systemName: tab.icon)
                            .font(.system(size: 22, weight: selectedTab == tab ? .semibold : .regular))
                            .symbolEffect(.bounce, value: selectedTab == tab)

                        Text(tab.rawValue)
                            .font(AppFont.caption(10, weight: selectedTab == tab ? .semibold : .medium))
                    }
                    .foregroundColor(selectedTab == tab ? .accent : .textMuted)
                    .frame(maxWidth: .infinity)
                }
            }
        }
        .padding(.top, 12)
        .padding(.bottom, 28)
        .background(
            Rectangle()
                .fill(.ultraThinMaterial)
                .overlay(
                    Rectangle()
                        .fill(Color.surface.opacity(0.8))
                )
        )
        .ignoresSafeArea()
    }
}

#Preview {
    ContentView()
        .modelContainer(for: [Cigar.self, HumidorEntry.self, JournalEntry.self], inMemory: true)
}
