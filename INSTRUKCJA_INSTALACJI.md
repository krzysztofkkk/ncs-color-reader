# Instrukcja instalacji aplikacji NCS Color Reader na iPhone

## Wymagania wstępne

1. **Komputer Mac** z systemem macOS
2. **Xcode** (najnowsza wersja) - pobierz bezpłatnie z App Store
3. **iPhone** z iOS 15.0 lub nowszym
4. **Kabel USB** do połączenia iPhone z komputerem Mac
5. **Apple ID** (darmowe konto)

## Krok 1: Instalacja Xcode

1. Otwórz **App Store** na swoim Macu
2. Wyszukaj "Xcode"
3. Kliknij "Pobierz" lub "Zainstaluj"
4. Poczekaj na zakończenie instalacji (może to zająć 30-60 minut, ponieważ Xcode jest dużym programem)

## Krok 2: Utworzenie projektu w Xcode

1. **Uruchom Xcode**
2. Wybierz **"Create a new Xcode project"**
3. Wybierz:
   - Platform: **iOS**
   - Template: **App**
   - Kliknij **Next**

4. Wypełnij informacje o projekcie:
   - **Product Name**: `NCSColorReader`
   - **Team**: Wybierz swoje Apple ID (jeśli nie masz, kliknij "Add Account..." i zaloguj się)
   - **Organization Identifier**: `com.twojenazwisko` (np. `com.jankowalski`)
   - **Interface**: **SwiftUI**
   - **Language**: **Swift**
   - Odznacz wszystkie checkboxy (Core Data, Tests, etc.)
   - Kliknij **Next**

5. Wybierz lokalizację: `/Users/akk043/Documents/NCS reader`
6. Kliknij **Create**

## Krok 3: Dodanie plików aplikacji

1. W Xcode, w lewym panelu (Navigator), usuń następujące domyślne pliki (prawy przycisk myszy → Delete → Move to Trash):
   - `ContentView.swift` (jeśli istnieje domyślny)
   - `NCSColorReaderApp.swift` (jeśli istnieje domyślny)

2. Przeciągnij wszystkie pliki `.swift` z folderu `/Users/akk043/Documents/NCS reader/` do Xcode:
   - `NCSColorReaderApp.swift`
   - `ContentView.swift`
   - `CameraManager.swift`
   - `CameraPreview.swift`
   - `NCSColorConverter.swift`
   
   Upewnij się, że zaznaczyłeś opcję **"Copy items if needed"**

3. **Dodaj uprawnienia do kamery:**
   - W lewym panelu kliknij na nazwę projektu (niebieski plik na górze)
   - Wybierz swój target (aplikację)
   - Kliknij zakładkę **"Info"**
   - Kliknij "+" aby dodać nowy klucz
   - Wpisz: `NSCameraUsageDescription`
   - W kolumnie "Value" wpisz: `Aplikacja potrzebuje dostępu do kamery, aby rozpoznawać kolory i konwertować je do systemu NCS.`

## Krok 4: Konfiguracja urządzenia iPhone

1. **Podłącz iPhone do Maca** kablem USB
2. **Na iPhonie**: 
   - Jeśli pojawi się komunikat "Trust This Computer?", kliknij **"Trust"**
   - Wprowadź kod dostępu do iPhone
3. **W Xcode**:
   - U góry ekranu, obok przycisków Play/Stop, zobaczysz menu wyboru urządzenia
   - Kliknij na nie i wybierz swój iPhone (zamiast symulatora)

## Krok 5: Konfiguracja podpisywania aplikacji

1. W lewym panelu kliknij na nazwę projektu (niebieski plik)
2. Wybierz swój target
3. Kliknij zakładkę **"Signing & Capabilities"**
4. Zaznacz checkbox **"Automatically manage signing"**
5. W polu **"Team"** wybierz swoje Apple ID
   - Jeśli nie ma Twojego konta, kliknij "Add Account..." i zaloguj się swoim Apple ID

**Ważne**: Przy darmowym koncie Apple ID możesz instalować aplikacje tylko na własnym urządzeniu i będą one ważne przez 7 dni. Po tym czasie musisz ponownie zainstalować aplikację.

## Krok 6: Instalacja aplikacji na iPhone

1. **Przygotowanie iPhone:**
   - Otwórz **Ustawienia** na iPhone
   - Przejdź do **Prywatność i bezpieczeństwo** → **Tryb dewelopera** (Developer Mode)
   - Włącz **Tryb dewelopera**
   - iPhone się zrestartuje
   - Po restarcie potwierdź włączenie trybu dewelopera

2. **Uruchomienie aplikacji z Xcode:**
   - W Xcode upewnij się, że wybrałeś swój iPhone jako urządzenie docelowe
   - Kliknij przycisk **Play (▶️)** w lewym górnym rogu lub naciśnij **Cmd + R**
   - Poczekaj na kompilację (pierwsze uruchomienie może zająć kilka minut)

3. **Zaufanie deweloperowi na iPhone:**
   - Jeśli pojawi się błąd "Untrusted Developer", przejdź na iPhone do:
   - **Ustawienia** → **Ogólne** → **VPN i zarządzanie urządzeniem**
   - Znajdź swój Apple ID
   - Kliknij **"Zaufaj [Twój Apple ID]"**
   - Potwierdź
   - Wróć do Xcode i ponownie kliknij Play

4. **Aplikacja uruchomi się na Twoim iPhone!**

## Krok 7: Korzystanie z aplikacji

1. Przy pierwszym uruchomieniu aplikacja poprosi o dostęp do kamery - kliknij **"Zezwól"**
2. Skieruj kamerę na powierzchnię o jednolitym kolorze
3. Ustaw celownik (krzyżyk) na środku koloru
4. Naciśnij przycisk **"Wykryj kolor"**
5. Aplikacja wyświetli najbliższy kod NCS

## Rozwiązywanie problemów

### Problem: "Failed to register bundle identifier"
**Rozwiązanie**: 
- W Xcode, w zakładce "Signing & Capabilities"
- Zmień "Bundle Identifier" na unikalny (np. dodaj swoje inicjały: `com.jankowalski.NCSColorReader`)

### Problem: "No signing certificate"
**Rozwiązanie**:
- Upewnij się, że jesteś zalogowany swoim Apple ID w Xcode
- Xcode → Preferences → Accounts → dodaj swoje Apple ID
- Wróć do projektu i wybierz swoje konto w polu "Team"

### Problem: Aplikacja przestaje działać po 7 dniach
**Rozwiązanie**:
- Podłącz iPhone do Maca
- W Xcode wybierz swój iPhone jako urządzenie
- Kliknij Play (▶️) aby ponownie zainstalować aplikację

### Problem: Czarny ekran w aplikacji
**Rozwiązanie**:
- Sprawdź czy aplikacja ma uprawnienia do kamery
- iPhone: Ustawienia → NCSColorReader → Aparat → włącz

## Alternatywna metoda: TestFlight (dla dłuższego użytkowania)

Jeśli chcesz, aby aplikacja działała dłużej niż 7 dni bez ponownej instalacji:

1. Załóż darmowe konto **Apple Developer** (możesz używać tego samego Apple ID)
2. W Xcode: Product → Archive
3. Po zakończeniu archiwizacji kliknij **"Distribute App"**
4. Wybierz **"TestFlight & App Store"**
5. Postępuj zgodnie z instrukcjami, aby przesłać aplikację do TestFlight
6. Na iPhone pobierz aplikację **TestFlight** z App Store
7. Zainstaluj swoją aplikację przez TestFlight (będzie działać przez 90 dni)

## Wsparcie techniczne

Jeśli masz problemy z instalacją:
- Upewnij się, że iPhone jest zaktualizowany do najnowszej wersji iOS
- Zrestartuj Xcode i iPhone
- Sprawdź połączenie USB (wypróbuj inny kabel)
- Upewnij się, że iPhone jest odblokowany podczas instalacji

---

**Powodzenia w rozpoznawaniu kolorów NCS! 🎨**
