import SwiftUI

struct CigarRowView: View {
    let cigar: Cigar

    var body: some View {
        HStack(spacing: 12) {
            // Placeholder for cigar band image
            RoundedRectangle(cornerRadius: 10)
                .fill(Color.cardBorder)
                .frame(width: 44, height: 44)
                .overlay(
                    Text(cigar.brand.prefix(1))
                        .font(AppFont.display(18, weight: .semibold))
                        .foregroundColor(.accent)
                )

            VStack(alignment: .leading, spacing: 3) {
                Text(cigar.name)
                    .font(AppFont.body(14, weight: .semibold))
                    .foregroundColor(.textPrimary)
                    .lineLimit(1)

                Text("\(cigar.origin) · \(cigar.wrapper) · \(cigar.shape.rawValue)")
                    .font(AppFont.body(11))
                    .foregroundColor(.textDim)
                    .lineLimit(1)

                StrengthMeterView(strength: cigar.strength)
            }

            Spacer()

            VStack(alignment: .trailing, spacing: 2) {
                if let rating = cigar.rating {
                    Text("\(rating)")
                        .font(AppFont.display(18))
                        .foregroundColor(.gold)
                }
                if let price = cigar.price {
                    Text("$\(String(format: "%.0f", price))")
                        .font(AppFont.body(11))
                        .foregroundColor(.textDim)
                }
            }
        }
        .padding(14)
        .background(Color.surface)
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(Color.cardBorder, lineWidth: 1)
        )
    }
}
