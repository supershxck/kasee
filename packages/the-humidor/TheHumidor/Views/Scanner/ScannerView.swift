import SwiftUI
import SwiftData

/// Band Scanner View with live camera integration
struct ScannerView: View {
    @State private var viewModel = ScannerViewModel()
    @Query private var knownCigars: [Cigar]
    @State private var showPermissionAlert = false

    var body: some View {
        VStack(spacing: 0) {
            // Header
            VStack(spacing: 4) {
                Text("Band Scanner")
                    .font(AppFont.display(22))
                    .foregroundColor(.textPrimary)

                Text("Point your camera at any cigar band")
                    .font(AppFont.body(13))
                    .foregroundColor(.textDim)
            }
            .padding(.top, 8)
            .padding(.bottom, 24)

            // Camera Viewfinder
            ZStack {
                RoundedRectangle(cornerRadius: 24)
                    .fill(Color.surface)
                    .frame(width: 260, height: 260)
                    .overlay(
                        RoundedRectangle(cornerRadius: 24)
                            .stroke(
                                viewModel.state == .scanning || viewModel.state == .analyzing ? Color.accent : Color.cardBorder,
                                lineWidth: 2
                            )
                    )
                    .shadow(
                        color: viewModel.state == .scanning ? .accentGlow : .clear,
                        radius: 20
                    )

                switch viewModel.state {
                case .ready:
                    VStack(spacing: 8) {
                        Image(systemName: "viewfinder")
                            .font(.system(size: 48, weight: .thin))
                            .foregroundColor(.textDim)
                        Text("Camera starting...")
                            .font(AppFont.body(13))
                            .foregroundColor(.textDim)
                    }

                case .scanning:
                    if viewModel.cameraService.permissionGranted {
                        CameraPreview(session: viewModel.cameraService.session)
                            .clipShape(RoundedRectangle(cornerRadius: 24))
                            .frame(width: 260, height: 260)
                    } else {
                        VStack(spacing: 12) {
                            Image(systemName: "camera.circle.fill")
                                .font(.system(size: 48))
                                .foregroundColor(.textDim)
                            Text("Camera permission required")
                                .font(AppFont.body(13))
                                .foregroundColor(.textDim)
                            Button("Grant Access") {
                                Task {
                                    await viewModel.cameraService.requestPermission()
                                    if !viewModel.cameraService.permissionGranted {
                                        showPermissionAlert = true
                                    }
                                }
                            }
                            .font(AppFont.body(13, weight: .semibold))
                            .foregroundColor(.accent)
                        }
                    }

                case .analyzing:
                    VStack(spacing: 8) {
                        ProgressView()
                            .tint(.accent)
                            .scaleEffect(1.2)
                        Text("Analyzing band...")
                            .font(AppFont.body(13))
                            .foregroundColor(.accent)
                    }

                case .matched:
                    if let cigar = viewModel.matchedCigar {
                        Text(cigar.brand.prefix(1))
                            .font(AppFont.display(48, weight: .semibold))
                            .foregroundColor(.accent)
                    }

                case .noMatch:
                    VStack(spacing: 8) {
                        Image(systemName: "questionmark.circle")
                            .font(.system(size: 48))
                            .foregroundColor(.textDim)
                        Text("No match found")
                            .font(AppFont.body(13))
                            .foregroundColor(.textDim)
                    }

                case .error(let message):
                    VStack(spacing: 8) {
                        Image(systemName: "exclamationmark.triangle")
                            .font(.system(size: 48))
                            .foregroundColor(.ember)
                        Text(message)
                            .font(AppFont.body(13))
                            .foregroundColor(.ember)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal, 20)
                    }
                }
            }
            .padding(.bottom, 24)
            .animation(.easeInOut(duration: 0.3), value: viewModel.state)

            // Action Button / Results
            switch viewModel.state {
            case .ready, .scanning:
                Button(action: { viewModel.captureAndRecognize(knownCigars: knownCigars) }) {
                    Text("Scan Cigar Band")
                        .font(AppFont.body(15, weight: .semibold))
                        .foregroundColor(.background)
                        .frame(maxWidth: 200)
                        .padding(.vertical, 14)
                        .background(Color.accent)
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                }
                .disabled(!viewModel.cameraService.permissionGranted || viewModel.state == .analyzing)

            case .analyzing:
                ProgressView()
                    .tint(.accent)

            case .matched:
                if let cigar = viewModel.matchedCigar {
                    ScanResultCard(cigar: cigar) {
                        withAnimation { viewModel.reset() }
                    }
                    .transition(.move(edge: .bottom).combined(with: .opacity))
                    .padding(.horizontal, Layout.screenPadding)
                }

            case .noMatch:
                VStack(spacing: 12) {
                    Text("Try scanning again with better lighting")
                        .font(AppFont.body(13))
                        .foregroundColor(.textDim)
                    Button(action: { viewModel.reset() }) {
                        Text("Scan Again")
                            .font(AppFont.body(15, weight: .semibold))
                            .foregroundColor(.background)
                            .frame(maxWidth: 200)
                            .padding(.vertical, 14)
                            .background(Color.accent)
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                    }
                }

            case .error:
                Button(action: { viewModel.reset() }) {
                    Text("Try Again")
                        .font(AppFont.body(15, weight: .semibold))
                        .foregroundColor(.background)
                        .frame(maxWidth: 200)
                        .padding(.vertical, 14)
                        .background(Color.accent)
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                }
            }

            Spacer()
        }
        .frame(maxWidth: .infinity)
        .background(Color.background)
        .task {
            await viewModel.onAppear()
        }
        .onDisappear {
            viewModel.onDisappear()
        }
        .alert("Camera Permission", isPresented: $showPermissionAlert) {
            Button("Open Settings") {
                if let url = URL(string: UIApplication.openSettingsURLString) {
                    UIApplication.shared.open(url)
                }
            }
            Button("Cancel", role: .cancel) {}
        } message: {
            Text("Please enable camera access in Settings to scan cigar bands.")
        }
    }
}

// MARK: - Scan Result Card

struct ScanResultCard: View {
    let cigar: Cigar
    let onScanAnother: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            // Match indicator
            HStack {
                Label("Match Found", systemImage: "checkmark.circle.fill")
                    .font(AppFont.mono(11))
                    .foregroundColor(.leaf)
                    .textCase(.uppercase)

                Spacer()

                if let rating = cigar.rating {
                    Text("\(rating)")
                        .font(AppFont.display(20))
                        .foregroundColor(.gold)
                }
            }

            // Cigar info
            Text(cigar.name)
                .font(AppFont.display(17))
                .foregroundColor(.textPrimary)

            Text("\(cigar.brand) · \(cigar.origin)")
                .font(AppFont.body(12))
                .foregroundColor(.textMuted)

            StrengthMeterView(strength: cigar.strength)

            // Radar
            HStack {
                Spacer()
                RadarChartView(profile: cigar.flavorProfile, size: 160)
                Spacer()
            }

            // Tasting notes
            VStack(alignment: .leading, spacing: 2) {
                Text("Tasting notes")
                    .font(AppFont.body(11))
                    .foregroundColor(.textDim)
                Text(cigar.tastingNotes)
                    .font(AppFont.body(12))
                    .foregroundColor(.textMuted)
                    .lineSpacing(3)
            }

            // Actions
            HStack(spacing: 8) {
                Button {
                    // TODO: Add to humidor
                } label: {
                    Text("Add to Humidor")
                        .font(AppFont.body(13, weight: .semibold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .foregroundColor(.background)
                        .background(Color.accent)
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }

                Button {
                    // TODO: Log in journal
                } label: {
                    Text("Log in Journal")
                        .font(AppFont.body(13, weight: .semibold))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 10)
                        .foregroundColor(.textPrimary)
                        .background(Color.cardBorder)
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
            }

            Button(action: onScanAnother) {
                Text("Scan Another")
                    .font(AppFont.body(13))
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 10)
                    .foregroundColor(.textMuted)
                    .overlay(
                        RoundedRectangle(cornerRadius: 10)
                            .stroke(Color.cardBorder, lineWidth: 1)
                    )
            }
        }
        .accentCardStyle()
    }
}
