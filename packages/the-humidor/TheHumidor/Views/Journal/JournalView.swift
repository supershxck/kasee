import SwiftUI
import SwiftData

struct JournalView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \JournalEntry.date, order: .reverse) private var entries: [JournalEntry]
    @State private var showingNewEntry = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: Layout.sectionSpacing) {
                // Header
                HStack {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Smoke Journal")
                            .font(AppFont.display(22))
                            .foregroundColor(.textPrimary)

                        Text("\(entries.count) session\(entries.count == 1 ? "" : "s") logged")
                            .font(AppFont.body(13))
                            .foregroundColor(.textDim)
                    }

                    Spacer()

                    Button {
                        showingNewEntry = true
                    } label: {
                        Text("+ Log")
                            .font(AppFont.body(13, weight: .semibold))
                            .foregroundColor(.background)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                            .background(Color.accent)
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                    }
                }

                if entries.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "book")
                            .font(.system(size: 40, weight: .thin))
                            .foregroundColor(.textDim)

                        Text("No sessions logged yet")
                            .font(AppFont.body(14))
                            .foregroundColor(.textDim)

                        Text("Tap \"+ Log\" to record your first smoke")
                            .font(AppFont.body(12))
                            .foregroundColor(.textDim)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 60)
                } else {
                    LazyVStack(spacing: Layout.cardSpacing) {
                        ForEach(entries) { entry in
                            JournalEntryRow(entry: entry)
                        }
                        .onDelete { offsets in
                            for index in offsets {
                                modelContext.delete(entries[index])
                            }
                        }
                    }
                }
            }
            .padding(.horizontal, Layout.screenPadding)
            .padding(.bottom, 20)
        }
        .background(Color.background)
        .sheet(isPresented: $showingNewEntry) {
            NewJournalEntrySheet()
                .presentationDetents([.large])
                .presentationDragIndicator(.visible)
        }
    }
}

// MARK: - Journal Entry Row

struct JournalEntryRow: View {
    let entry: JournalEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(entry.cigarName)
                        .font(AppFont.body(14, weight: .semibold))
                        .foregroundColor(.textPrimary)

                    HStack(spacing: 4) {
                        Text(entry.date, style: .date)
                            .font(AppFont.body(11))
                            .foregroundColor(.textDim)

                        if !entry.pairedWith.isEmpty {
                            Text("·")
                                .foregroundColor(.textDim)
                            Text("Paired: \(entry.pairedWith)")
                                .font(AppFont.body(11))
                                .foregroundColor(.textDim)
                        }
                    }
                }

                Spacer()

                Text("\(entry.rating)")
                    .font(AppFont.display(16))
                    .foregroundColor(.gold)
            }

            // Quick impressions
            HStack(spacing: 12) {
                ImpressionPill(label: "Strength", value: entry.impressionStrength)
                ImpressionPill(label: "Complexity", value: entry.impressionComplexity)
                ImpressionPill(label: "Balance", value: entry.impressionBalance)
            }

            HStack(spacing: 8) {
                Label(entry.burnQuality.rawValue, systemImage: entry.burnQuality.icon)
                    .font(AppFont.body(10))
                    .foregroundColor(.textDim)

                Label(entry.drawQuality.rawValue, systemImage: "wind")
                    .font(AppFont.body(10))
                    .foregroundColor(.textDim)

                if entry.wouldSmokeAgain {
                    Label("Again", systemImage: "arrow.counterclockwise")
                        .font(AppFont.body(10))
                        .foregroundColor(.leaf)
                }
            }

            if !entry.notes.isEmpty {
                Text(entry.notes)
                    .font(AppFont.body(12))
                    .foregroundColor(.textMuted)
                    .lineSpacing(3)
                    .lineLimit(3)
            }
        }
        .cardStyle()
    }
}

// MARK: - Impression Pill

struct ImpressionPill: View {
    let label: String
    let value: Int // 1-5

    var body: some View {
        VStack(spacing: 2) {
            HStack(spacing: 1) {
                ForEach(1...5, id: \.self) { i in
                    Circle()
                        .fill(i <= value ? Color.accent : Color.cardBorder)
                        .frame(width: 4, height: 4)
                }
            }
            Text(label)
                .font(AppFont.body(9))
                .foregroundColor(.textDim)
        }
    }
}

// MARK: - New Entry Sheet

struct NewJournalEntrySheet: View {
    @Environment(\.modelContext) private var modelContext
    @Environment(\.dismiss) private var dismiss

    @State private var cigarName = ""
    @State private var pairedWith = ""
    @State private var notes = ""
    @State private var location = ""
    @State private var rating = 80
    @State private var burnQuality: BurnQuality = .good
    @State private var drawQuality: DrawQuality = .good
    @State private var wouldSmokeAgain = true
    @State private var impressionStrength = 3
    @State private var impressionComplexity = 3
    @State private var impressionBalance = 3

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    // Cigar Name
                    FormField(label: "CIGAR") {
                        TextField("e.g. Padrón 1964 Anniversary", text: $cigarName)
                            .font(AppFont.body(14))
                    }

                    // Paired With
                    FormField(label: "PAIRED WITH") {
                        TextField("e.g. Woodford Reserve", text: $pairedWith)
                            .font(AppFont.body(14))
                    }

                    // Rating
                    FormField(label: "RATING: \(rating)") {
                        Slider(value: Binding(
                            get: { Double(rating) },
                            set: { rating = Int($0) }
                        ), in: 50...100, step: 1)
                        .tint(.accent)
                    }

                    // Quick Impressions
                    FormField(label: "IMPRESSIONS") {
                        VStack(spacing: 12) {
                            ImpressionSlider(label: "Strength", value: $impressionStrength)
                            ImpressionSlider(label: "Complexity", value: $impressionComplexity)
                            ImpressionSlider(label: "Balance", value: $impressionBalance)
                        }
                    }

                    // Burn & Draw
                    HStack(spacing: 12) {
                        FormField(label: "BURN") {
                            Picker("Burn", selection: $burnQuality) {
                                ForEach(BurnQuality.allCases, id: \.self) { q in
                                    Text(q.rawValue).tag(q)
                                }
                            }
                            .pickerStyle(.menu)
                            .tint(.textPrimary)
                        }

                        FormField(label: "DRAW") {
                            Picker("Draw", selection: $drawQuality) {
                                ForEach(DrawQuality.allCases, id: \.self) { q in
                                    Text(q.rawValue).tag(q)
                                }
                            }
                            .pickerStyle(.menu)
                            .tint(.textPrimary)
                        }
                    }

                    // Would smoke again
                    Toggle(isOn: $wouldSmokeAgain) {
                        Text("Would smoke again")
                            .font(AppFont.body(13))
                            .foregroundColor(.textPrimary)
                    }
                    .tint(.accent)

                    // Notes
                    FormField(label: "NOTES") {
                        TextField("How was the smoke?", text: $notes, axis: .vertical)
                            .font(AppFont.body(14))
                            .lineLimit(3...6)
                    }

                    // Location
                    FormField(label: "LOCATION") {
                        TextField("e.g. Back patio, Grand Havana Room", text: $location)
                            .font(AppFont.body(14))
                    }
                }
                .padding(.horizontal, Layout.screenPadding)
                .padding(.bottom, 40)
            }
            .background(Color.background)
            .navigationTitle("Log Session")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Cancel") { dismiss() }
                        .foregroundColor(.textMuted)
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Save") { save() }
                        .font(AppFont.body(14, weight: .semibold))
                        .foregroundColor(.accent)
                        .disabled(cigarName.trimmingCharacters(in: .whitespaces).isEmpty)
                }
            }
        }
    }

    private func save() {
        let entry = JournalEntry(
            cigarName: cigarName,
            rating: rating,
            pairedWith: pairedWith,
            notes: notes,
            location: location,
            wouldSmokeAgain: wouldSmokeAgain,
            burnQuality: burnQuality,
            drawQuality: drawQuality,
            impressionStrength: impressionStrength,
            impressionComplexity: impressionComplexity,
            impressionBalance: impressionBalance
        )
        modelContext.insert(entry)
        dismiss()
    }
}

// MARK: - Form Field

struct FormField<Content: View>: View {
    let label: String
    @ViewBuilder let content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(label)
                .font(AppFont.mono(11))
                .foregroundColor(.textDim)
                .tracking(0.5)

            content
                .padding(12)
                .background(Color.surface)
                .clipShape(RoundedRectangle(cornerRadius: 10))
                .overlay(
                    RoundedRectangle(cornerRadius: 10)
                        .stroke(Color.cardBorder, lineWidth: 1)
                )
        }
    }
}

// MARK: - Impression Slider

struct ImpressionSlider: View {
    let label: String
    @Binding var value: Int

    var body: some View {
        HStack {
            Text(label)
                .font(AppFont.body(12))
                .foregroundColor(.textDim)
                .frame(width: 80, alignment: .leading)

            HStack(spacing: 8) {
                ForEach(1...5, id: \.self) { i in
                    Circle()
                        .fill(i <= value ? Color.accent : Color.cardBorder)
                        .frame(width: 20, height: 20)
                        .onTapGesture { value = i }
                }
            }
        }
    }
}
