import SwiftUI

struct RadarChartView: View {
    let profile: FlavorProfile
    let size: CGFloat

    init(profile: FlavorProfile, size: CGFloat = 180) {
        self.profile = profile
        self.size = size
    }

    private var axes: [(label: String, value: Int)] { profile.axes }
    private var n: Int { axes.count }

    var body: some View {
        Canvas { context, canvasSize in
            let center = CGPoint(x: canvasSize.width / 2, y: canvasSize.height / 2)
            let radius = min(canvasSize.width, canvasSize.height) * 0.38

            // Grid rings
            for level in [0.25, 0.5, 0.75, 1.0] {
                let gridPath = polygonPath(center: center, radius: radius * level, sides: n)
                context.stroke(gridPath, with: .color(.cardBorder), lineWidth: 0.5)
            }

            // Axis lines
            for i in 0..<n {
                let point = pointOnCircle(center: center, radius: radius, index: i, total: n)
                var line = Path()
                line.move(to: center)
                line.addLine(to: point)
                context.stroke(line, with: .color(.cardBorder), lineWidth: 0.5)
            }

            // Data polygon fill
            let dataPath = dataPolygonPath(center: center, radius: radius)
            context.fill(dataPath, with: .color(.accent.opacity(0.15)))
            context.stroke(dataPath, with: .color(.accent), lineWidth: 1.5)

            // Data points
            for i in 0..<n {
                let value = CGFloat(axes[i].value) / 10.0
                let point = pointOnCircle(center: center, radius: radius * value, index: i, total: n)
                let dotRect = CGRect(x: point.x - 3, y: point.y - 3, width: 6, height: 6)
                context.fill(Path(ellipseIn: dotRect), with: .color(.accent))
            }

            // Labels
            for i in 0..<n {
                let labelPoint = pointOnCircle(center: center, radius: radius * 1.25, index: i, total: n)
                let text = Text(axes[i].label)
                    .font(AppFont.body(9))
                    .foregroundColor(.textMuted)
                context.draw(
                    context.resolve(text),
                    at: labelPoint,
                    anchor: .center
                )
            }
        }
        .frame(width: size, height: size)
    }

    // MARK: - Geometry

    private func pointOnCircle(center: CGPoint, radius: CGFloat, index: Int, total: Int) -> CGPoint {
        let angle = (CGFloat.pi * 2 * CGFloat(index)) / CGFloat(total) - .pi / 2
        return CGPoint(
            x: center.x + radius * cos(angle),
            y: center.y + radius * sin(angle)
        )
    }

    private func polygonPath(center: CGPoint, radius: CGFloat, sides: Int) -> Path {
        var path = Path()
        for i in 0..<sides {
            let point = pointOnCircle(center: center, radius: radius, index: i, total: sides)
            if i == 0 { path.move(to: point) }
            else { path.addLine(to: point) }
        }
        path.closeSubpath()
        return path
    }

    private func dataPolygonPath(center: CGPoint, radius: CGFloat) -> Path {
        var path = Path()
        for i in 0..<n {
            let value = CGFloat(axes[i].value) / 10.0
            let point = pointOnCircle(center: center, radius: radius * value, index: i, total: n)
            if i == 0 { path.move(to: point) }
            else { path.addLine(to: point) }
        }
        path.closeSubpath()
        return path
    }
}

#Preview {
    RadarChartView(
        profile: FlavorProfile(earth: 7, spice: 5, sweet: 6, wood: 8, cream: 4, pepper: 3),
        size: 220
    )
    .padding()
    .background(Color.background)
}
