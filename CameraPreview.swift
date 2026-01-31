import SwiftUI
import AVFoundation

struct CameraPreview: UIViewRepresentable {
    @ObservedObject var cameraManager: CameraManager
    
    func makeUIView(context: Context) -> UIView {
        let view = UIView(frame: .zero)
        
        cameraManager.preview.frame = view.bounds
        cameraManager.preview.videoGravity = .resizeAspectFill
        view.layer.addSublayer(cameraManager.preview)
        
        return view
    }
    
    func updateUIView(_ uiView: UIView, context: Context) {
        DispatchQueue.main.async {
            cameraManager.preview.frame = uiView.bounds
        }
    }
}
