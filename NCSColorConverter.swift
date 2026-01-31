import SwiftUI

struct NCSColor {
    let code: String
    let name: String
    let r: Double
    let g: Double
    let b: Double
}

struct NCSColorConverter {
    // Reprezentatywna baza kolorów NCS z kodami
    static let ncsColors: [NCSColor] = [
        // Białe i szare
        NCSColor(code: "S 0500-N", name: "Biały", r: 1.0, g: 1.0, b: 1.0),
        NCSColor(code: "S 1000-N", name: "Jasnoszary", r: 0.9, g: 0.9, b: 0.9),
        NCSColor(code: "S 2000-N", name: "Szary jasny", r: 0.8, g: 0.8, b: 0.8),
        NCSColor(code: "S 3000-N", name: "Szary", r: 0.7, g: 0.7, b: 0.7),
        NCSColor(code: "S 4000-N", name: "Szary ciemny", r: 0.6, g: 0.6, b: 0.6),
        NCSColor(code: "S 5000-N", name: "Ciemnoszary", r: 0.5, g: 0.5, b: 0.5),
        NCSColor(code: "S 6000-N", name: "Grafitowy", r: 0.4, g: 0.4, b: 0.4),
        NCSColor(code: "S 7000-N", name: "Antracytowy", r: 0.3, g: 0.3, b: 0.3),
        NCSColor(code: "S 8000-N", name: "Czarny", r: 0.2, g: 0.2, b: 0.2),
        NCSColor(code: "S 9000-N", name: "Głęboka czerń", r: 0.05, g: 0.05, b: 0.05),
        
        // Żółte
        NCSColor(code: "S 0580-Y", name: "Żółty jasny", r: 1.0, g: 0.98, b: 0.6),
        NCSColor(code: "S 1070-Y", name: "Cytrynowy", r: 0.98, g: 0.95, b: 0.4),
        NCSColor(code: "S 2060-Y", name: "Żółty", r: 0.95, g: 0.85, b: 0.2),
        NCSColor(code: "S 3050-Y", name: "Żółty intensywny", r: 0.9, g: 0.75, b: 0.15),
        NCSColor(code: "S 1020-Y", name: "Kremowy", r: 0.98, g: 0.96, b: 0.82),
        
        // Pomarańczowe
        NCSColor(code: "S 0570-Y40R", name: "Brzoskwiniowy", r: 1.0, g: 0.85, b: 0.65),
        NCSColor(code: "S 1070-Y50R", name: "Pomarańczowy jasny", r: 0.98, g: 0.7, b: 0.35),
        NCSColor(code: "S 2070-Y50R", name: "Pomarańczowy", r: 0.95, g: 0.55, b: 0.2),
        NCSColor(code: "S 3060-Y50R", name: "Pomarańczowy ciemny", r: 0.85, g: 0.45, b: 0.15),
        
        // Czerwone
        NCSColor(code: "S 0580-Y90R", name: "Różowy jasny", r: 1.0, g: 0.85, b: 0.88),
        NCSColor(code: "S 1080-Y90R", name: "Różowy", r: 0.98, g: 0.6, b: 0.68),
        NCSColor(code: "S 2070-R", name: "Czerwony jasny", r: 0.95, g: 0.35, b: 0.35),
        NCSColor(code: "S 3060-R", name: "Czerwony", r: 0.85, g: 0.2, b: 0.2),
        NCSColor(code: "S 4050-R", name: "Czerwony ciemny", r: 0.7, g: 0.15, b: 0.15),
        NCSColor(code: "S 5040-R", name: "Bordowy", r: 0.5, g: 0.1, b: 0.1),
        
        // Fioletowe
        NCSColor(code: "S 1030-R50B", name: "Lawendowy", r: 0.85, g: 0.75, b: 0.95),
        NCSColor(code: "S 2050-R50B", name: "Fioletowy jasny", r: 0.75, g: 0.55, b: 0.85),
        NCSColor(code: "S 3050-R50B", name: "Fioletowy", r: 0.6, g: 0.35, b: 0.75),
        NCSColor(code: "S 4050-R50B", name: "Fioletowy ciemny", r: 0.45, g: 0.2, b: 0.6),
        
        // Niebieskie
        NCSColor(code: "S 0540-R90B", name: "Błękitny", r: 0.75, g: 0.92, b: 1.0),
        NCSColor(code: "S 1060-R90B", name: "Niebieski jasny", r: 0.5, g: 0.8, b: 0.98),
        NCSColor(code: "S 2065-R90B", name: "Niebieski", r: 0.25, g: 0.6, b: 0.95),
        NCSColor(code: "S 3060-R90B", name: "Niebieski intensywny", r: 0.15, g: 0.45, b: 0.85),
        NCSColor(code: "S 4055-R90B", name: "Niebieski ciemny", r: 0.1, g: 0.3, b: 0.7),
        NCSColor(code: "S 5040-R90B", name: "Granatowy", r: 0.05, g: 0.2, b: 0.5),
        
        // Turkusowe
        NCSColor(code: "S 1050-B50G", name: "Turkusowy jasny", r: 0.5, g: 0.9, b: 0.9),
        NCSColor(code: "S 2050-B50G", name: "Turkusowy", r: 0.3, g: 0.8, b: 0.8),
        NCSColor(code: "S 3040-B50G", name: "Turkusowy ciemny", r: 0.2, g: 0.65, b: 0.65),
        
        // Zielone
        NCSColor(code: "S 0560-G", name: "Zielony jasny", r: 0.65, g: 0.95, b: 0.65),
        NCSColor(code: "S 1070-G", name: "Zielony limonkowy", r: 0.5, g: 0.9, b: 0.4),
        NCSColor(code: "S 2060-G", name: "Zielony", r: 0.35, g: 0.8, b: 0.3),
        NCSColor(code: "S 3060-G", name: "Zielony intensywny", r: 0.2, g: 0.7, b: 0.2),
        NCSColor(code: "S 4050-G", name: "Zielony ciemny", r: 0.15, g: 0.55, b: 0.15),
        NCSColor(code: "S 5040-G", name: "Zielony butelkowy", r: 0.1, g: 0.4, b: 0.1),
        
        // Oliwkowe
        NCSColor(code: "S 2050-G60Y", name: "Oliwkowy jasny", r: 0.7, g: 0.75, b: 0.4),
        NCSColor(code: "S 3040-G60Y", name: "Oliwkowy", r: 0.55, g: 0.6, b: 0.3),
        NCSColor(code: "S 4040-G60Y", name: "Oliwkowy ciemny", r: 0.4, g: 0.45, b: 0.2),
        
        // Brązowe
        NCSColor(code: "S 2020-Y30R", name: "Beżowy", r: 0.9, g: 0.85, b: 0.75),
        NCSColor(code: "S 3020-Y30R", name: "Beżowy ciemny", r: 0.8, g: 0.72, b: 0.6),
        NCSColor(code: "S 4030-Y40R", name: "Brązowy jasny", r: 0.7, g: 0.55, b: 0.4),
        NCSColor(code: "S 5030-Y40R", name: "Brązowy", r: 0.6, g: 0.42, b: 0.28),
        NCSColor(code: "S 6030-Y40R", name: "Brązowy ciemny", r: 0.45, g: 0.3, b: 0.2),
        NCSColor(code: "S 7020-Y40R", name: "Czekoladowy", r: 0.3, g: 0.2, b: 0.15),
    ]
    
    static func convertToNCS(color: Color) -> (code: String, name: String) {
        // Extract RGB components
        let uiColor = UIColor(color)
        var r: CGFloat = 0
        var g: CGFloat = 0
        var b: CGFloat = 0
        var a: CGFloat = 0
        
        uiColor.getRed(&r, green: &g, blue: &b, alpha: &a)
        
        // Find closest NCS color using Euclidean distance in RGB space
        var minDistance = Double.infinity
        var closestColor = ncsColors[0]
        
        for ncsColor in ncsColors {
            let distance = sqrt(
                pow(Double(r) - ncsColor.r, 2) +
                pow(Double(g) - ncsColor.g, 2) +
                pow(Double(b) - ncsColor.b, 2)
            )
            
            if distance < minDistance {
                minDistance = distance
                closestColor = ncsColor
            }
        }
        
        return (code: closestColor.code, name: closestColor.name)
    }
}
