import AVFoundation
import SwiftUI
import Vision

/// Manages the camera capture session for cigar band scanning.
/// Provides a live preview layer and frame capture for image recognition.
///
/// Usage:
/// 1. Call `startSession()` to begin camera preview
/// 2. Call `captureFrame()` to grab current frame for analysis
/// 3. Feed captured frame to `BandRecognitionService`
/// 4. Call `stopSession()` when leaving scanner

@MainActor
class CameraService: NSObject, ObservableObject {
    @Published var isRunning = false
    @Published var permissionGranted = false
    @Published var capturedImage: CGImage?
    @Published var error: CameraError?

    let session = AVCaptureSession()
    private let output = AVCapturePhotoOutput()
    private let videoOutput = AVCaptureVideoDataOutput()
    private let sessionQueue = DispatchQueue(label: "com.thehumidor.camera")

    enum CameraError: LocalizedError {
        case permissionDenied
        case deviceUnavailable
        case configurationFailed

        var errorDescription: String? {
            switch self {
            case .permissionDenied: return "Camera access denied. Enable in Settings."
            case .deviceUnavailable: return "No camera available on this device."
            case .configurationFailed: return "Camera configuration failed."
            }
        }
    }

    // MARK: - Permission

    func requestPermission() async {
        let status = AVCaptureDevice.authorizationStatus(for: .video)
        switch status {
        case .authorized:
            permissionGranted = true
        case .notDetermined:
            permissionGranted = await AVCaptureDevice.requestAccess(for: .video)
        default:
            permissionGranted = false
            error = .permissionDenied
        }
    }

    // MARK: - Session Lifecycle

    func startSession() {
        guard permissionGranted else { return }

        sessionQueue.async { [weak self] in
            guard let self else { return }
            self.configureSession()

            if !self.session.isRunning {
                self.session.startRunning()
                Task { @MainActor in
                    self.isRunning = true
                }
            }
        }
    }

    func stopSession() {
        sessionQueue.async { [weak self] in
            guard let self else { return }
            if self.session.isRunning {
                self.session.stopRunning()
                Task { @MainActor in
                    self.isRunning = false
                }
            }
        }
    }

    private func configureSession() {
        session.beginConfiguration()
        session.sessionPreset = .high

        // Camera input
        guard let device = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back),
              let input = try? AVCaptureDeviceInput(device: device),
              session.canAddInput(input) else {
            Task { @MainActor in self.error = .deviceUnavailable }
            session.commitConfiguration()
            return
        }
        session.addInput(input)

        // Video output for frame capture
        videoOutput.setSampleBufferDelegate(self, queue: sessionQueue)
        videoOutput.alwaysDiscardsLateVideoFrames = true
        if session.canAddOutput(videoOutput) {
            session.addOutput(videoOutput)
        }

        // Photo output for high-res capture
        if session.canAddOutput(output) {
            session.addOutput(output)
        }

        // Auto-focus for close-up band reading
        if device.isFocusModeSupported(.continuousAutoFocus) {
            try? device.lockForConfiguration()
            device.focusMode = .continuousAutoFocus
            device.unlockForConfiguration()
        }

        session.commitConfiguration()
    }

    // MARK: - Frame Capture

    /// Captures a single high-res photo for band recognition
    func capturePhoto() {
        let settings = AVCapturePhotoSettings()
        output.capturePhoto(with: settings, delegate: self)
    }
}

// MARK: - Video Frame Delegate

extension CameraService: AVCaptureVideoDataOutputSampleBufferDelegate {
    nonisolated func captureOutput(
        _ output: AVCaptureOutput,
        didOutput sampleBuffer: CMSampleBuffer,
        from connection: AVCaptureConnection
    ) {
        // For real-time preview processing (e.g., bounding box overlay)
        // In production: run lightweight detection here to show "band detected" indicator
        // Heavy recognition happens on explicit capture only
    }
}

// MARK: - Photo Capture Delegate

extension CameraService: AVCapturePhotoCaptureDelegate {
    nonisolated func photoOutput(
        _ output: AVCapturePhotoOutput,
        didFinishProcessingPhoto photo: AVCapturePhoto,
        error: Error?
    ) {
        guard let imageData = photo.fileDataRepresentation(),
              let uiImage = UIImage(data: imageData),
              let cgImage = uiImage.cgImage else { return }

        Task { @MainActor in
            self.capturedImage = cgImage
        }
    }
}

// MARK: - Camera Preview (UIViewRepresentable)

struct CameraPreview: UIViewRepresentable {
    let session: AVCaptureSession

    func makeUIView(context: Context) -> UIView {
        let view = UIView(frame: .zero)
        let previewLayer = AVCaptureVideoPreviewLayer(session: session)
        previewLayer.videoGravity = .resizeAspectFill
        previewLayer.cornerRadius = 24
        view.layer.addSublayer(previewLayer)
        context.coordinator.previewLayer = previewLayer
        return view
    }

    func updateUIView(_ uiView: UIView, context: Context) {
        context.coordinator.previewLayer?.frame = uiView.bounds
    }

    func makeCoordinator() -> Coordinator { Coordinator() }

    class Coordinator {
        var previewLayer: AVCaptureVideoPreviewLayer?
    }
}
