# NCS Color Reader

Aplikacja iOS do rozpoznawania kolorów i konwersji ich do systemu NCS (Natural Color System).

## Funkcje

- 📷 **Detekcja kolorów w czasie rzeczywistym** - użyj kamery iPhone do rozpoznawania kolorów
- 🎨 **Konwersja do NCS** - automatyczne mapowanie kolorów na najbliższe kody NCS
- 📊 **Rozbudowana paleta NCS** - ponad 50 popularnych kolorów NCS w bazie
- 🎯 **Precyzyjny celownik** - łatwe wycelowanie w konkretny kolor
- ℹ️ **Intuicyjny interfejs** - przyjazny dla użytkownika design

## System NCS

Natural Color System (NCS) to logiczny system klasyfikacji kolorów oparty na sześciu podstawowych kolorach:
- Biały (W)
- Czarny (S - Svart)
- Żółty (Y)
- Czerwony (R)
- Niebieski (B)
- Zielony (G)

Każdy kolor w systemie NCS jest opisany za pomocą kodu określającego:
- Stopień czerni (S)
- Chromatyczność
- Odcień (kombinacja podstawowych kolorów)

Przykład: `S 2060-Y90R` oznacza kolor z 20% czerni, 60% chromatycznością, i odcieniem między żółtym (Y) a czerwonym (R).

## Wymagania systemowe

- iOS 15.0 lub nowszy
- iPhone z kamerą
- Xcode 13.0 lub nowszy (do kompilacji)

## Instalacja

Zobacz szczegółowy plik [INSTRUKCJA_INSTALACJI.md](INSTRUKCJA_INSTALACJI.md) dla pełnych instrukcji instalacji aplikacji na iPhone.

## Jak używać

1. Uruchom aplikację
2. Przyznaj dostęp do kamery (przy pierwszym uruchomieniu)
3. Skieruj kamerę na powierzchnię o jednolitym kolorze
4. Ustaw celownik (krzyżyk) na środku koloru, który chcesz zidentyfikować
5. Naciśnij przycisk "Wykryj kolor"
6. Aplikacja wyświetli:
   - Podgląd wykrytego koloru
   - Kod NCS (np. S 2060-R)
   - Nazwę koloru (np. "Czerwony jasny")

## Wskazówki dla najlepszych wyników

- Używaj dobrego oświetlenia (najlepiej światło naturalne)
- Trzymaj iPhone stabilnie
- Skieruj kamerę prostopadle do powierzchni
- Wybieraj powierzchnie o jednolitym kolorze
- Unikaj błyszczących lub refleksyjnych powierzchni
- Nie używaj przy bardzo słabym lub barwnym oświetleniu (np. świece, neony)

## Architektura aplikacji

```
NCSColorReader/
├── NCSColorReaderApp.swift      # Główny plik aplikacji
├── ContentView.swift             # Główny interfejs użytkownika
├── CameraManager.swift           # Zarządzanie kamerą i dostępem AVFoundation
├── CameraPreview.swift           # Komponent podglądu kamery
└── NCSColorConverter.swift       # Algorytm konwersji RGB → NCS
```

## Technologie

- **SwiftUI** - nowoczesny framework UI
- **AVFoundation** - dostęp do kamery i przetwarzanie obrazu
- **Core Image** - analiza pikseli i detekcja kolorów
- **Algorytm Euclidean Distance** - znajdowanie najbliższego koloru NCS

## Ograniczenia

- Aplikacja kompilowana z darmowym Apple ID działa tylko 7 dni (wymaga ponownej instalacji)
- Dokładność detekcji zależy od warunków oświetleniowych
- Baza kolorów NCS zawiera reprezentatywny zbiór - nie wszystkie możliwe kody NCS
- Wymaga fizycznego iPhone (nie działa na symulatorze iOS)

## Przyszłe ulepszenia

- [ ] Rozszerzenie bazy kolorów NCS do pełnej palety (~2000 kolorów)
- [ ] Historia ostatnio wykrytych kolorów
- [ ] Eksport kolorów do pliku/udostępnianie
- [ ] Tryb porównywania dwóch kolorów
- [ ] Kalibracja dla różnych warunków oświetleniowych
- [ ] Obsługa formatu RAL i Pantone
- [ ] Ciemny motyw interfejsu

## Licencja

Ten projekt jest stworzony do użytku osobistego.

## Autor

Utworzone dla rozpoznawania kolorów według systemu NCS.

---

Jeśli masz pytania lub sugestie, proszę o kontakt! 🎨
