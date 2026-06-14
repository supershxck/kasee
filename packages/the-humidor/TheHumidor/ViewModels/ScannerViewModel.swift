import SwiftUI
import SwiftData

@MainActor
@Observable
class ScannerViewModel {
    enum State: Equatable {
        case ready
        case scanning
        case analyzing
        case matched(cigarName: String)
        case noMatch
        case error(String)

        static func == (lhs: State, rhs: State) -> Bool {
            switch (lhs, rhs) {
            case (.ready, .ready), (.scanning, .scanning),
                 (.analyzing, .analyzing), (.noMatch, .noMatch):
                return true
            case (.matched(let a), .matched(let b)):
                return a == b
            case (.error(let a), .error(let b)):
                return a == b
            default:
                return false
            }
        }
    }

    var state: State = .ready
    var matchedCigar: Cigar?
    var extractedTexts: [String] = []
    var confidence: Float = 0

    let cameraService = CameraService()

    // MARK: - Lifecycle

    func onAppear() async {
        await cameraService.requestPermission()
        if cameraService.permissionGranted {
            cameraService.startSession()
            state = .scanning
        }
    }

    func onDisappear() {
        cameraService.stopSession()
        state = .ready
    }

    // MARK: - Capture & Recognize

    func captureAndRecognize(knownCigars: [Cigar]) {
        state = .analyzing
        cameraService.capturePhoto()

        // Observe captured image
        // In production, use Combine or async stream to observe capturedImage
        // For now, simulate with delay
        Task {
            // Wait for photo capture
            try? await Task.sleep(for: .seconds(0.5))

            guard let image = cameraService.capturedImage else {
                state = .error("Failed to capture image")
                return
            }

            let result = await BandRecognitionService.recognize(
                image: image,
                knownCigars: knownCigars
            )

            extractedTexts = result.extractedText
            confidence = result.confidence

            if let match = result.matchedCigar {
                // Find the full Cigar model from the match
                matchedCigar = knownCigars.first { $0.name == match.name }
                state = .matched(cigarName: match.name)
            } else {
                state = .noMatch
            }
        }
    }

    // MARK: - Reset

    func reset() {
        matchedCigar = nil
        extractedTexts = []
        confidence = 0
        state = .scanning
    }

    // MARK: - Manual Search Fallback

    /// When scanner can't match, user can search manually
    func manualMatch(cigar: Cigar) {
        matchedCigar = cigar
        state = .matched(cigarName: cigar.name)
    }
}
