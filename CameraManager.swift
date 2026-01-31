import SwiftUI
import AVFoundation

class CameraManager: NSObject, ObservableObject {
    @Published var isAuthorized = false
    @Published var session = AVCaptureSession()
    @Published var output = AVCaptureVideoDataOutput()
    @Published var preview = AVCaptureVideoPreviewLayer()
    
    private var currentPixelBuffer: CVPixelBuffer?
    private let sessionQueue = DispatchQueue(label: "camera.session.queue")
    
    func checkPermissions() {
        switch AVCaptureDevice.authorizationStatus(for: .video) {
        case .authorized:
            isAuthorized = true
            setupCamera()
        case .notDetermined:
            AVCaptureDevice.requestAccess(for: .video) { [weak self] granted in
                DispatchQueue.main.async {
                    self?.isAuthorized = granted
                    if granted {
                        self?.setupCamera()
                    }
                }
            }
        default:
            isAuthorized = false
        }
    }
    
    private func setupCamera() {
        sessionQueue.async { [weak self] in
            guard let self = self else { return }
            
            self.session.beginConfiguration()
            self.session.sessionPreset = .photo
            
            guard let device = AVCaptureDevice.default(.builtInWideAngleCamera, for: .video, position: .back),
                  let input = try? AVCaptureDeviceInput(device: device) else {
                self.session.commitConfiguration()
                return
            }
            
            if self.session.canAddInput(input) {
                self.session.addInput(input)
            }
            
            self.output.setSampleBufferDelegate(self, queue: DispatchQueue(label: "camera.frame.queue"))
            self.output.videoSettings = [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA]
            
            if self.session.canAddOutput(self.output) {
                self.session.addOutput(self.output)
            }
            
            self.session.commitConfiguration()
            
            DispatchQueue.main.async {
                self.preview = AVCaptureVideoPreviewLayer(session: self.session)
                self.preview.videoGravity = .resizeAspectFill
            }
            
            self.session.startRunning()
        }
    }
    
    func getCenterPixelColor() -> Color? {
        guard let pixelBuffer = currentPixelBuffer else { return nil }
        
        CVPixelBufferLockBaseAddress(pixelBuffer, .readOnly)
        defer { CVPixelBufferUnlockBaseAddress(pixelBuffer, .readOnly) }
        
        let width = CVPixelBufferGetWidth(pixelBuffer)
        let height = CVPixelBufferGetHeight(pixelBuffer)
        let bytesPerRow = CVPixelBufferGetBytesPerRow(pixelBuffer)
        
        guard let baseAddress = CVPixelBufferGetBaseAddress(pixelBuffer) else { return nil }
        
        // Get center pixel
        let centerX = width / 2
        let centerY = height / 2
        
        // Sample multiple pixels around center for better accuracy
        var r: CGFloat = 0
        var g: CGFloat = 0
        var b: CGFloat = 0
        var count: CGFloat = 0
        
        let sampleRadius = 10
        for dy in -sampleRadius...sampleRadius {
            for dx in -sampleRadius...sampleRadius {
                let x = centerX + dx
                let y = centerY + dy
                
                guard x >= 0 && x < width && y >= 0 && y < height else { continue }
                
                let pixelOffset = y * bytesPerRow + x * 4
                let pixel = baseAddress.advanced(by: pixelOffset).assumingMemoryBound(to: UInt8.self)
                
                b += CGFloat(pixel[0])
                g += CGFloat(pixel[1])
                r += CGFloat(pixel[2])
                count += 1
            }
        }
        
        r = r / count / 255.0
        g = g / count / 255.0
        b = b / count / 255.0
        
        return Color(red: Double(r), green: Double(g), blue: Double(b))
    }
}

extension CameraManager: AVCaptureVideoDataOutputSampleBufferDelegate {
    func captureOutput(_ output: AVCaptureOutput, didOutput sampleBuffer: CMSampleBuffer, from connection: AVCaptureConnection) {
        guard let pixelBuffer = CMSampleBufferGetImageBuffer(sampleBuffer) else { return }
        currentPixelBuffer = pixelBuffer
    }
}
