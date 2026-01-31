import SwiftUI
import AVFoundation

struct ContentView: View {
    @StateObject private var cameraManager = CameraManager()
    @State private var detectedColor: Color = .clear
    @State private var ncsCode: String = ""
    @State private var ncsName: String = ""
    @State private var showingInfo = false
    
    var body: some View {
        ZStack {
            // Camera Preview
            CameraPreview(cameraManager: cameraManager)
                .ignoresSafeArea()
            
            VStack {
                Spacer()
                
                // Color detection overlay
                VStack(spacing: 20) {
                    // Crosshair for color picking
                    Image(systemName: "scope")
                        .font(.system(size: 60))
                        .foregroundColor(.white)
                        .shadow(color: .black, radius: 2)
                    
                    Text("Skieruj kamerę na kolor")
                        .font(.headline)
                        .foregroundColor(.white)
                        .padding(10)
                        .background(.black.opacity(0.6))
                        .cornerRadius(10)
                }
                
                Spacer()
                
                // Results panel
                VStack(spacing: 15) {
                    HStack {
                        // Color swatch
                        RoundedRectangle(cornerRadius: 15)
                            .fill(detectedColor)
                            .frame(width: 80, height: 80)
                            .overlay(
                                RoundedRectangle(cornerRadius: 15)
                                    .stroke(Color.white, lineWidth: 3)
                            )
                            .shadow(radius: 5)
                        
                        VStack(alignment: .leading, spacing: 8) {
                            Text("Kod NCS:")
                                .font(.subheadline)
                                .foregroundColor(.gray)
                            
                            Text(ncsCode.isEmpty ? "—" : ncsCode)
                                .font(.title2)
                                .fontWeight(.bold)
                            
                            if !ncsName.isEmpty {
                                Text(ncsName)
                                    .font(.caption)
                                    .foregroundColor(.gray)
                            }
                        }
                        
                        Spacer()
                    }
                    .padding()
                    .background(.ultraThinMaterial)
                    .cornerRadius(20)
                    
                    // Action buttons
                    HStack(spacing: 15) {
                        Button(action: captureColor) {
                            HStack {
                                Image(systemName: "camera.fill")
                                Text("Wykryj kolor")
                            }
                            .font(.headline)
                            .foregroundColor(.white)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.blue)
                            .cornerRadius(15)
                        }
                        
                        Button(action: { showingInfo = true }) {
                            Image(systemName: "info.circle.fill")
                                .font(.title2)
                                .foregroundColor(.white)
                                .frame(width: 50, height: 50)
                                .background(Color.gray.opacity(0.6))
                                .cornerRadius(15)
                        }
                    }
                }
                .padding()
            }
        }
        .onAppear {
            cameraManager.checkPermissions()
        }
        .sheet(isPresented: $showingInfo) {
            InfoView()
        }
    }
    
    private func captureColor() {
        if let color = cameraManager.getCenterPixelColor() {
            detectedColor = color
            let ncsResult = NCSColorConverter.convertToNCS(color: color)
            ncsCode = ncsResult.code
            ncsName = ncsResult.name
            
            // Haptic feedback
            let generator = UIImpactFeedbackGenerator(style: .medium)
            generator.impactOccurred()
        }
    }
}

struct InfoView: View {
    @Environment(\.dismiss) var dismiss
    
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    Text("O aplikacji")
                        .font(.title)
                        .fontWeight(.bold)
                    
                    Text("NCS Color Reader to aplikacja do rozpoznawania kolorów i konwersji ich do systemu NCS (Natural Color System).")
                        .font(.body)
                    
                    Divider()
                    
                    Text("Jak używać:")
                        .font(.headline)
                    
                    VStack(alignment: .leading, spacing: 10) {
                        HStack(alignment: .top) {
                            Text("1.")
                                .fontWeight(.bold)
                            Text("Skieruj kamerę na powierzchnię o jednolitym kolorze")
                        }
                        
                        HStack(alignment: .top) {
                            Text("2.")
                                .fontWeight(.bold)
                            Text("Ustaw celownik na środku koloru")
                        }
                        
                        HStack(alignment: .top) {
                            Text("3.")
                                .fontWeight(.bold)
                            Text("Naciśnij przycisk 'Wykryj kolor'")
                        }
                        
                        HStack(alignment: .top) {
                            Text("4.")
                                .fontWeight(.bold)
                            Text("Aplikacja wyświetli najbliższy kod NCS")
                        }
                    }
                    
                    Divider()
                    
                    Text("System NCS")
                        .font(.headline)
                    
                    Text("Natural Color System (NCS) to logiczny system kolorów oparty na tym, jak oko ludzkie postrzega kolory. Kody NCS są używane w projektowaniu, architekturze i produkcji.")
                        .font(.body)
                    
                    Spacer()
                }
                .padding()
            }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Zamknij") {
                        dismiss()
                    }
                }
            }
        }
    }
}
