// Main application logic
let video = null;
let canvas = null;
let ctx = null;
let stream = null;
let colorHistory = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    video = document.getElementById('video');
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    initCamera();
    setupEventListeners();
    loadHistory();
});

// Setup event listeners
function setupEventListeners() {
    document.getElementById('captureBtn').addEventListener('click', captureColor);
    document.getElementById('infoBtn').addEventListener('click', openModal);
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);
    
    // Close modal on backdrop click
    document.getElementById('infoModal').addEventListener('click', (e) => {
        if (e.target.id === 'infoModal') {
            closeModal();
        }
    });
}

// Initialize camera
async function initCamera() {
    try {
        const constraints = {
            video: {
                facingMode: 'environment', // Use back camera on mobile
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            }
        };
        
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        video.srcObject = stream;
        
        video.addEventListener('loadedmetadata', () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
        });
        
        // Hide error message, show video
        document.getElementById('noCameraMessage').classList.add('hidden');
        video.classList.remove('hidden');
        
    } catch (error) {
        console.error('Error accessing camera:', error);
        showCameraError();
    }
}

// Show camera error
function showCameraError() {
    document.getElementById('videoContainer').style.display = 'none';
    document.getElementById('noCameraMessage').classList.remove('hidden');
}

// Capture color from center of video
function captureColor() {
    if (!video.videoWidth || !video.videoHeight) {
        alert('Kamera nie jest jeszcze gotowa. Spróbuj ponownie za chwilę.');
        return;
    }
    
    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Get center pixel area (sample multiple pixels for better accuracy)
    const centerX = Math.floor(canvas.width / 2);
    const centerY = Math.floor(canvas.height / 2);
    const sampleRadius = 10;
    
    let totalR = 0;
    let totalG = 0;
    let totalB = 0;
    let count = 0;
    
    // Sample pixels in a circle around center
    for (let dy = -sampleRadius; dy <= sampleRadius; dy++) {
        for (let dx = -sampleRadius; dx <= sampleRadius; dx++) {
            // Check if within circle
            if (dx * dx + dy * dy <= sampleRadius * sampleRadius) {
                const x = centerX + dx;
                const y = centerY + dy;
                
                if (x >= 0 && x < canvas.width && y >= 0 && y < canvas.height) {
                    const imageData = ctx.getImageData(x, y, 1, 1);
                    const pixel = imageData.data;
                    
                    totalR += pixel[0];
                    totalG += pixel[1];
                    totalB += pixel[2];
                    count++;
                }
            }
        }
    }
    
    // Calculate average color
    const r = Math.round(totalR / count);
    const g = Math.round(totalG / count);
    const b = Math.round(totalB / count);
    
    // Find closest NCS color
    const ncsResult = findClosestNCS(r, g, b);
    
    // Display result
    displayColorResult(r, g, b, ncsResult);
    
    // Add to history
    addToHistory(r, g, b, ncsResult);
    
    // Haptic feedback (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// Display color result
function displayColorResult(r, g, b, ncsResult) {
    const colorSwatch = document.getElementById('colorSwatch');
    const ncsCode = document.getElementById('ncsCode');
    const ncsName = document.getElementById('ncsName');
    const rgbValue = document.getElementById('rgbValue');
    
    colorSwatch.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    ncsCode.textContent = ncsResult.code;
    ncsName.textContent = ncsResult.name;
    rgbValue.textContent = `rgb(${r}, ${g}, ${b})`;
}

// Add color to history
function addToHistory(r, g, b, ncsResult) {
    const colorData = {
        r, g, b,
        code: ncsResult.code,
        name: ncsResult.name,
        timestamp: Date.now()
    };
    
    // Add to beginning of history
    colorHistory.unshift(colorData);
    
    // Keep only last 20 colors
    if (colorHistory.length > 20) {
        colorHistory = colorHistory.slice(0, 20);
    }
    
    // Save to localStorage
    saveHistory();
    
    // Update UI
    renderHistory();
}

// Render history
function renderHistory() {
    const historyList = document.getElementById('historyList');
    const historySection = document.getElementById('historySection');
    
    if (colorHistory.length === 0) {
        historySection.classList.add('hidden');
        return;
    }
    
    historySection.classList.remove('hidden');
    historyList.innerHTML = '';
    
    colorHistory.forEach(color => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        item.innerHTML = `
            <div class="color-swatch" style="background-color: rgb(${color.r}, ${color.g}, ${color.b})"></div>
            <div class="history-item-info">
                <div class="history-item-code">${color.code}</div>
                <div class="history-item-name">${color.name}</div>
            </div>
        `;
        
        historyList.appendChild(item);
    });
}

// Save history to localStorage
function saveHistory() {
    try {
        localStorage.setItem('ncsColorHistory', JSON.stringify(colorHistory));
    } catch (e) {
        console.error('Error saving history:', e);
    }
}

// Load history from localStorage
function loadHistory() {
    try {
        const saved = localStorage.getItem('ncsColorHistory');
        if (saved) {
            colorHistory = JSON.parse(saved);
            renderHistory();
        }
    } catch (e) {
        console.error('Error loading history:', e);
    }
}

// Clear history
function clearHistory() {
    if (confirm('Czy na pewno chcesz wyczyścić historię kolorów?')) {
        colorHistory = [];
        saveHistory();
        renderHistory();
    }
}

// Open modal
function openModal() {
    document.getElementById('infoModal').classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('infoModal').classList.add('hidden');
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
});
