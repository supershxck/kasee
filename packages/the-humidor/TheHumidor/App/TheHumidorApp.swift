import SwiftUI
import SwiftData

@main
struct TheHumidorApp: App {
    let container: ModelContainer

    init() {
        let schema = Schema([
            Cigar.self,
            HumidorEntry.self,
            JournalEntry.self,
        ])
        
        // Use in-memory for simulator to avoid sandbox issues, file-based for device
        let isSimulator = ProcessInfo.processInfo.environment["SIMULATOR_DEVICE_NAME"] != nil
        let config = ModelConfiguration(
            schema: schema,
            isStoredInMemoryOnly: isSimulator
        )
        
        do {
            container = try ModelContainer(for: schema, configurations: [config])
        } catch {
            print("Failed to create container: \(error)")
            // Fallback to in-memory
            let fallback = ModelConfiguration(schema: schema, isStoredInMemoryOnly: true)
            container = try! ModelContainer(for: schema, configurations: [fallback])
        }
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
        }
        .modelContainer(container)
    }
}
