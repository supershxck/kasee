import SwiftUI

struct SectionHeaderView: View {
    let title: String
    var subtitle: String? = nil
    var actionLabel: String? = nil
    var action: (() -> Void)? = nil

    var body: some View {
        HStack(alignment: .firstTextBaseline) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(AppFont.display(18))
                    .foregroundColor(.textPrimary)

                if let subtitle {
                    Text(subtitle)
                        .font(AppFont.body(12))
                        .foregroundColor(.textDim)
                }
            }

            Spacer()

            if let actionLabel, let action {
                Button(action: action) {
                    Text(actionLabel)
                        .font(AppFont.body(13))
                        .foregroundColor(.accent)
                }
            }
        }
        .padding(.bottom, 12)
    }
}
