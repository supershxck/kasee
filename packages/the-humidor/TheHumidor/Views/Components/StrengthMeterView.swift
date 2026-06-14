import SwiftUI

struct StrengthMeterView: View {
    let strength: Strength

    var body: some View {
        HStack(spacing: 3) {
            ForEach(0..<5) { i in
                RoundedRectangle(cornerRadius: 3)
                    .fill(i <= strength.index ? Color.accent : Color.cardBorder)
                    .frame(width: 16, height: 6)
            }

            Text(strength.rawValue)
                .font(AppFont.body(11))
                .foregroundColor(.textMuted)
                .padding(.leading, 4)
        }
    }
}

#Preview {
    VStack(spacing: 12) {
        StrengthMeterView(strength: .mild)
        StrengthMeterView(strength: .medium)
        StrengthMeterView(strength: .full)
    }
    .padding()
    .background(Color.background)
}
