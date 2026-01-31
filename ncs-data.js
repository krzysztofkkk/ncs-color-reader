// Baza kolorów NCS z kodami RGB
const NCS_COLORS = [
    // Białe i szare
    { code: "S 0500-N", name: "Biały", r: 255, g: 255, b: 255 },
    { code: "S 1000-N", name: "Jasnoszary", r: 230, g: 230, b: 230 },
    { code: "S 1500-N", name: "Szary bardzo jasny", r: 215, g: 215, b: 215 },
    { code: "S 2000-N", name: "Szary jasny", r: 204, g: 204, b: 204 },
    { code: "S 2500-N", name: "Szary", r: 191, g: 191, b: 191 },
    { code: "S 3000-N", name: "Szary średni", r: 179, g: 179, b: 179 },
    { code: "S 3500-N", name: "Szary", r: 166, g: 166, b: 166 },
    { code: "S 4000-N", name: "Szary ciemny", r: 153, g: 153, b: 153 },
    { code: "S 4500-N", name: "Ciemnoszary", r: 140, g: 140, b: 140 },
    { code: "S 5000-N", name: "Ciemnoszary", r: 128, g: 128, b: 128 },
    { code: "S 5500-N", name: "Grafitowy", r: 115, g: 115, b: 115 },
    { code: "S 6000-N", name: "Grafitowy ciemny", r: 102, g: 102, b: 102 },
    { code: "S 6500-N", name: "Antracytowy", r: 89, g: 89, b: 89 },
    { code: "S 7000-N", name: "Antracytowy ciemny", r: 77, g: 77, b: 77 },
    { code: "S 7500-N", name: "Czarny", r: 64, g: 64, b: 64 },
    { code: "S 8000-N", name: "Czarny głęboki", r: 51, g: 51, b: 51 },
    { code: "S 8500-N", name: "Głęboka czerń", r: 38, g: 38, b: 38 },
    { code: "S 9000-N", name: "Czerń", r: 13, g: 13, b: 13 },
    
    // Żółte
    { code: "S 0502-Y", name: "Biały ciepły", r: 255, g: 253, b: 245 },
    { code: "S 0505-Y20R", name: "Kremowy bardzo jasny", r: 255, g: 251, b: 240 },
    { code: "S 0510-Y10R", name: "Kremowy jasny", r: 255, g: 248, b: 230 },
    { code: "S 0515-Y", name: "Żółty bardzo jasny", r: 255, g: 250, b: 215 },
    { code: "S 0520-Y", name: "Kremowy", r: 255, g: 245, b: 210 },
    { code: "S 0530-Y", name: "Cytrynowy jasny", r: 255, g: 245, b: 180 },
    { code: "S 0540-Y", name: "Żółty pastelowy", r: 255, g: 242, b: 153 },
    { code: "S 0550-Y", name: "Żółty jasny", r: 255, g: 238, b: 128 },
    { code: "S 0560-Y", name: "Cytrynowy", r: 255, g: 235, b: 102 },
    { code: "S 0570-Y", name: "Żółty", r: 255, g: 230, b: 77 },
    { code: "S 0580-Y", name: "Żółty intensywny", r: 255, g: 226, b: 51 },
    { code: "S 1060-Y", name: "Cytrynowy żywy", r: 250, g: 225, b: 102 },
    { code: "S 1070-Y", name: "Żółty żywy", r: 250, g: 217, b: 51 },
    { code: "S 1080-Y", name: "Żółty mocny", r: 247, g: 210, b: 26 },
    { code: "S 2060-Y", name: "Żółty", r: 242, g: 205, b: 92 },
    { code: "S 2070-Y", name: "Żółty intensywny", r: 237, g: 195, b: 51 },
    { code: "S 3050-Y", name: "Złoty", r: 230, g: 191, b: 77 },
    { code: "S 3060-Y", name: "Żółty ciemny", r: 222, g: 179, b: 38 },
    
    // Pomarańczowe
    { code: "S 0510-Y30R", name: "Brzoskwiniowy bardzo jasny", r: 255, g: 245, b: 225 },
    { code: "S 0520-Y30R", name: "Morelowy jasny", r: 255, g: 235, b: 205 },
    { code: "S 0530-Y40R", name: "Brzoskwiniowy", r: 255, g: 230, b: 190 },
    { code: "S 0540-Y40R", name: "Pomarańczowy pastelowy", r: 255, g: 222, b: 166 },
    { code: "S 0550-Y50R", name: "Pomarańczowy jasny", r: 255, g: 210, b: 140 },
    { code: "S 0560-Y50R", name: "Pomarańczowy", r: 255, g: 195, b: 115 },
    { code: "S 0570-Y50R", name: "Mandarynkowy", r: 255, g: 178, b: 89 },
    { code: "S 1060-Y50R", name: "Pomarańczowy żywy", r: 250, g: 178, b: 89 },
    { code: "S 1070-Y50R", name: "Pomarańczowy intensywny", r: 247, g: 160, b: 64 },
    { code: "S 2060-Y50R", name: "Pomarańczowy mocny", r: 242, g: 153, b: 64 },
    { code: "S 2070-Y50R", name: "Pomarańczowy ciemny", r: 235, g: 140, b: 51 },
    { code: "S 3060-Y50R", name: "Bursztynowy", r: 217, g: 115, b: 38 },
    
    // Czerwone
    { code: "S 0505-R", name: "Różowy bardzo jasny", r: 255, g: 245, b: 245 },
    { code: "S 0510-R", name: "Różowy jasny", r: 255, g: 235, b: 235 },
    { code: "S 0515-R10B", name: "Różowy", r: 255, g: 230, b: 235 },
    { code: "S 0520-R", name: "Różowy pastelowy", r: 255, g: 225, b: 230 },
    { code: "S 0530-R", name: "Różowy", r: 255, g: 210, b: 215 },
    { code: "S 0540-R", name: "Koralowy jasny", r: 255, g: 195, b: 200 },
    { code: "S 0550-R", name: "Koralowy", r: 255, g: 179, b: 186 },
    { code: "S 0565-R", name: "Różowy intensywny", r: 255, g: 153, b: 166 },
    { code: "S 0580-Y90R", name: "Różowy żywy", r: 255, g: 140, b: 153 },
    { code: "S 1070-Y90R", name: "Czerwony jasny", r: 250, g: 115, b: 128 },
    { code: "S 1080-Y90R", name: "Czerwony", r: 247, g: 89, b: 102 },
    { code: "S 2060-R", name: "Czerwony", r: 242, g: 89, b: 89 },
    { code: "S 2070-R", name: "Czerwony intensywny", r: 235, g: 64, b: 64 },
    { code: "S 3060-R", name: "Czerwony ciemny", r: 217, g: 51, b: 51 },
    { code: "S 4050-R", name: "Bordowy", r: 191, g: 38, b: 38 },
    { code: "S 5040-R", name: "Bordowy ciemny", r: 166, g: 26, b: 26 },
    { code: "S 6030-R", name: "Winny", r: 140, g: 26, b: 26 },
    
    // Fioletowe
    { code: "S 0510-R50B", name: "Lawendowy bardzo jasny", r: 245, g: 240, b: 255 },
    { code: "S 0520-R50B", name: "Lawendowy jasny", r: 235, g: 225, b: 255 },
    { code: "S 1020-R50B", name: "Lawendowy", r: 217, g: 191, b: 242 },
    { code: "S 1030-R50B", name: "Liliowy", r: 204, g: 179, b: 235 },
    { code: "S 2030-R50B", name: "Fioletowy jasny", r: 191, g: 153, b: 217 },
    { code: "S 2040-R50B", name: "Fioletowy", r: 179, g: 140, b: 210 },
    { code: "S 3040-R50B", name: "Fioletowy średni", r: 166, g: 115, b: 191 },
    { code: "S 3050-R50B", name: "Fioletowy intensywny", r: 153, g: 89, b: 191 },
    { code: "S 4040-R50B", name: "Fioletowy ciemny", r: 140, g: 77, b: 166 },
    { code: "S 4050-R50B", name: "Śliwkowy", r: 115, g: 51, b: 153 },
    { code: "S 5030-R50B", name: "Fioletowy głęboki", r: 102, g: 51, b: 128 },
    
    // Niebieskie
    { code: "S 0510-R90B", name: "Błękitny bardzo jasny", r: 235, g: 245, b: 255 },
    { code: "S 0520-R90B", name: "Błękitny jasny", r: 217, g: 235, b: 255 },
    { code: "S 0530-R90B", name: "Błękitny", r: 191, g: 225, b: 255 },
    { code: "S 0540-R90B", name: "Błękit jasny", r: 166, g: 210, b: 255 },
    { code: "S 1030-R90B", name: "Niebieski pastelowy", r: 153, g: 204, b: 250 },
    { code: "S 1040-R90B", name: "Niebieski jasny", r: 128, g: 191, b: 250 },
    { code: "S 1050-R90B", name: "Niebieski", r: 102, g: 179, b: 247 },
    { code: "S 2050-R90B", name: "Niebieski żywy", r: 77, g: 166, b: 242 },
    { code: "S 2060-R90B", name: "Niebieski intensywny", r: 64, g: 153, b: 242 },
    { code: "S 2065-R90B", name: "Niebieski mocny", r: 38, g: 140, b: 235 },
    { code: "S 3060-R90B", name: "Niebieski ciemny", r: 38, g: 115, b: 217 },
    { code: "S 4050-R90B", name: "Kobaltowy", r: 26, g: 89, b: 191 },
    { code: "S 4055-R90B", name: "Niebieski głęboki", r: 26, g: 77, b: 179 },
    { code: "S 5030-R90B", name: "Granatowy", r: 26, g: 64, b: 153 },
    { code: "S 5040-R90B", name: "Granatowy ciemny", r: 13, g: 51, b: 128 },
    { code: "S 6030-R90B", name: "Granatowy głęboki", r: 13, g: 38, b: 102 },
    
    // Turkusowe
    { code: "S 0520-B30G", name: "Turkusowy bardzo jasny", r: 217, g: 242, b: 242 },
    { code: "S 0530-B30G", name: "Turkusowy jasny", r: 191, g: 235, b: 235 },
    { code: "S 1030-B40G", name: "Turkusowy pastelowy", r: 153, g: 217, b: 217 },
    { code: "S 1040-B40G", name: "Turkusowy", r: 128, g: 210, b: 210 },
    { code: "S 1050-B50G", name: "Cyjan jasny", r: 102, g: 204, b: 204 },
    { code: "S 2040-B50G", name: "Turkusowy żywy", r: 77, g: 191, b: 191 },
    { code: "S 2050-B50G", name: "Turkusowy intensywny", r: 64, g: 179, b: 179 },
    { code: "S 3040-B50G", name: "Turkusowy ciemny", r: 51, g: 166, b: 166 },
    { code: "S 4030-B50G", name: "Morski", r: 38, g: 140, b: 140 },
    { code: "S 5020-B50G", name: "Morski ciemny", r: 26, g: 115, b: 115 },
    
    // Zielone
    { code: "S 0510-G", name: "Zielony bardzo jasny", r: 235, g: 255, b: 235 },
    { code: "S 0520-G", name: "Zielony jasny", r: 217, g: 255, b: 217 },
    { code: "S 0530-G", name: "Zielony pastelowy", r: 191, g: 250, b: 191 },
    { code: "S 0540-G", name: "Limonkowy jasny", r: 166, g: 242, b: 166 },
    { code: "S 0550-G", name: "Zielony jaskrawy", r: 140, g: 235, b: 140 },
    { code: "S 0560-G", name: "Limonkowy", r: 115, g: 230, b: 115 },
    { code: "S 1050-G", name: "Zielony jasny żywy", r: 102, g: 217, b: 102 },
    { code: "S 1060-G", name: "Zielony żywy", r: 77, g: 210, b: 77 },
    { code: "S 1070-G", name: "Zielony intensywny", r: 51, g: 204, b: 51 },
    { code: "S 2060-G", name: "Zielony", r: 64, g: 191, b: 64 },
    { code: "S 2070-G", name: "Zielony mocny", r: 38, g: 179, b: 38 },
    { code: "S 3060-G", name: "Zielony ciemny", r: 51, g: 166, b: 51 },
    { code: "S 4050-G", name: "Zielony głęboki", r: 38, g: 140, b: 38 },
    { code: "S 4055-G", name: "Zielony butelkowy", r: 26, g: 128, b: 26 },
    { code: "S 5030-G", name: "Zielony ciemny", r: 26, g: 102, b: 26 },
    { code: "S 5040-G", name: "Leśny", r: 26, g: 89, b: 26 },
    { code: "S 6020-G", name: "Leśny ciemny", r: 13, g: 77, b: 13 },
    
    // Oliwkowe i ziemiste
    { code: "S 1020-G60Y", name: "Oliwkowy jasny", r: 217, g: 217, b: 153 },
    { code: "S 2020-G60Y", name: "Oliwkowy", r: 204, g: 204, b: 128 },
    { code: "S 2030-G60Y", name: "Oliwkowy średni", r: 191, g: 191, b: 102 },
    { code: "S 3020-G60Y", name: "Oliwkowy ciemny", r: 179, g: 179, b: 102 },
    { code: "S 3030-G60Y", name: "Khaki", r: 166, g: 166, b: 77 },
    { code: "S 4020-G60Y", name: "Khaki ciemny", r: 153, g: 153, b: 77 },
    { code: "S 4030-G60Y", name: "Oliwkowy głęboki", r: 140, g: 140, b: 51 },
    
    // Brązowe
    { code: "S 0505-Y30R", name: "Kremowy ciepły", r: 255, g: 250, b: 240 },
    { code: "S 1005-Y30R", name: "Beżowy bardzo jasny", r: 245, g: 240, b: 230 },
    { code: "S 1010-Y30R", name: "Beżowy jasny", r: 235, g: 227, b: 210 },
    { code: "S 1510-Y30R", name: "Piaskowy", r: 230, g: 220, b: 200 },
    { code: "S 2005-Y30R", name: "Beżowy", r: 230, g: 217, b: 191 },
    { code: "S 2010-Y30R", name: "Beżowy ciepły", r: 222, g: 207, b: 179 },
    { code: "S 2020-Y30R", name: "Beżowy ciemny", r: 217, g: 191, b: 153 },
    { code: "S 3010-Y30R", name: "Taupe", r: 204, g: 184, b: 153 },
    { code: "S 3020-Y40R", name: "Brązowy jasny", r: 191, g: 166, b: 128 },
    { code: "S 4010-Y30R", name: "Brązowy średni", r: 179, g: 159, b: 128 },
    { code: "S 4020-Y40R", name: "Brązowy", r: 166, g: 140, b: 102 },
    { code: "S 5010-Y30R", name: "Brązowy ciemny", r: 153, g: 133, b: 102 },
    { code: "S 5020-Y40R", name: "Kasztanowy", r: 140, g: 115, b: 77 },
    { code: "S 6010-Y30R", name: "Brązowy głęboki", r: 128, g: 108, b: 77 },
    { code: "S 6020-Y40R", name: "Czekoladowy", r: 115, g: 89, b: 51 },
    { code: "S 7010-Y30R", name: "Czekoladowy ciemny", r: 102, g: 82, b: 51 },
    { code: "S 7020-Y40R", name: "Brąz ciemny", r: 89, g: 64, b: 38 },
    { code: "S 8010-Y30R", name: "Seppia", r: 77, g: 57, b: 38 },
];

// Funkcja do obliczania odległości między kolorami w przestrzeni RGB
function colorDistance(r1, g1, b1, r2, g2, b2) {
    return Math.sqrt(
        Math.pow(r1 - r2, 2) +
        Math.pow(g1 - g2, 2) +
        Math.pow(b1 - b2, 2)
    );
}

// Funkcja do znalezienia najbliższego koloru NCS
function findClosestNCS(r, g, b) {
    let minDistance = Infinity;
    let closestColor = NCS_COLORS[0];
    
    for (const ncsColor of NCS_COLORS) {
        const distance = colorDistance(r, g, b, ncsColor.r, ncsColor.g, ncsColor.b);
        
        if (distance < minDistance) {
            minDistance = distance;
            closestColor = ncsColor;
        }
    }
    
    return {
        code: closestColor.code,
        name: closestColor.name,
        r: closestColor.r,
        g: closestColor.g,
        b: closestColor.b
    };
}
