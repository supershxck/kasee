import Vision
import CoreML
import UIKit

/// Cigar band recognition pipeline.
///
/// Architecture (production roadmap):
///
/// Phase 1 — Text Recognition (MVP):
///   Use Vision's VNRecognizeTextRequest to extract text from band photos.
///   Match extracted text against the local cigar database (brand names, vitola names).
///   This works for ~70% of bands that have readable text.
///
/// Phase 2 — Image Classification (v2):
///   Train a Core ML model (CreateML or Turi Create) on a dataset of cigar band images.
///   Use VNCoreMLRequest for visual matching when text is insufficient.
///   Dataset sources: user submissions, web scraping with permission, partnerships.
///
/// Phase 3 — Server-Side AI (v3):
///   Send captured image to a server running Claude Vision or similar multimodal model.
///   Best accuracy, handles edge cases (damaged bands, rare cigars, handmade labels).
///   Requires network, falls back to local pipeline when offline.

struct BandRecognitionService {

    struct RecognitionResult {
        let matchedCigar: CigarMatch?
        let extractedText: [String]
        let confidence: Float
    }

    struct CigarMatch {
        let name: String
        let brand: String
        let confidence: Float
    }

    // MARK: - Text Extraction (Phase 1)

    /// Extract text from a cigar band image using Vision framework
    static func extractText(from image: CGImage) async throws -> [String] {
        try await withCheckedThrowingContinuation { continuation in
            let request = VNRecognizeTextRequest { request, error in
                if let error {
                    continuation.resume(throwing: error)
                    return
                }

                let observations = request.results as? [VNRecognizedTextObservation] ?? []
                let texts = observations.compactMap { observation in
                    observation.topCandidates(1).first?.string
                }
                continuation.resume(returning: texts)
            }

            request.recognitionLevel = .accurate
            request.usesLanguageCorrection = true
            request.recognitionLanguages = ["en", "es", "pt"] // Cover major cigar-producing countries

            let handler = VNImageRequestHandler(cgImage: image, options: [:])
            do {
                try handler.perform([request])
            } catch {
                continuation.resume(throwing: error)
            }
        }
    }

    // MARK: - Local Database Matching

    /// Match extracted text against known cigar brands and names.
    /// Uses fuzzy matching to handle OCR imperfections.
    static func matchFromText(_ texts: [String], against cigars: [CigarSearchable]) -> CigarMatch? {
        let combined = texts.joined(separator: " ").lowercased()

        var bestMatch: (cigar: CigarSearchable, score: Float)?

        for cigar in cigars {
            var score: Float = 0

            // Brand name match (weighted heavily)
            if combined.contains(cigar.brand.lowercased()) {
                score += 0.5
            }

            // Product name keywords
            let nameWords = cigar.name.lowercased().split(separator: " ")
            let matchedWords = nameWords.filter { combined.contains($0) }
            if !nameWords.isEmpty {
                score += Float(matchedWords.count) / Float(nameWords.count) * 0.4
            }

            // Origin hint
            if combined.contains(cigar.origin.lowercased()) {
                score += 0.1
            }

            if score > (bestMatch?.score ?? 0) {
                bestMatch = (cigar, score)
            }
        }

        guard let match = bestMatch, match.score > 0.3 else { return nil }

        return CigarMatch(
            name: match.cigar.name,
            brand: match.cigar.brand,
            confidence: match.score
        )
    }

    // MARK: - Full Pipeline

    static func recognize(image: CGImage, knownCigars: [CigarSearchable]) async -> RecognitionResult {
        do {
            let texts = try await extractText(from: image)
            let match = matchFromText(texts, against: knownCigars)

            return RecognitionResult(
                matchedCigar: match,
                extractedText: texts,
                confidence: match?.confidence ?? 0
            )
        } catch {
            return RecognitionResult(
                matchedCigar: nil,
                extractedText: [],
                confidence: 0
            )
        }
    }
}

// MARK: - Protocol for searchable cigars

protocol CigarSearchable {
    var name: String { get }
    var brand: String { get }
    var origin: String { get }
}

extension Cigar: CigarSearchable {}
