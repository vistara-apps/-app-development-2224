import React, { useEffect, useRef, useState } from 'react'
import { Camera, AlertCircle } from 'lucide-react'

interface QRScannerProps {
  onScan: (data: string) => void
  onError: (error: string) => void
}

export function QRScanner({ onScan, onError }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scanInterval = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    startScanning()
    return () => {
      stopScanning()
    }
  }, [])

  const startScanning = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera if available
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.play()
        setIsScanning(true)
        setError(null)

        // Start scanning for QR codes
        scanInterval.current = setInterval(() => {
          scanForQRCode()
        }, 1000)
      }
    } catch (err) {
      const errorMessage = 'Camera access denied or not available'
      setError(errorMessage)
      onError(errorMessage)
    }
  }

  const stopScanning = () => {
    if (scanInterval.current) {
      clearInterval(scanInterval.current)
      scanInterval.current = null
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setIsScanning(false)
  }

  const scanForQRCode = () => {
    if (!videoRef.current || !canvasRef.current || !isScanning) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context || video.readyState !== video.HAVE_ENOUGH_DATA) return

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Get image data
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height)

    // For a real implementation, you would use a QR code detection library here
    // This is a simplified mock that looks for specific patterns
    // In production, use libraries like qr-scanner or jsQR
    try {
      // Mock QR code detection - replace with actual QR scanning library
      const mockQRData = detectMockQRCode(imageData)
      if (mockQRData) {
        stopScanning()
        onScan(mockQRData)
      }
    } catch (err) {
      console.error('QR scanning error:', err)
    }
  }

  // Mock QR code detection - replace with actual library
  const detectMockQRCode = (imageData: ImageData): string | null => {
    // This is a placeholder - in real implementation, use jsQR or similar
    // For demo purposes, we'll simulate finding a QR code after a delay
    const randomDetection = Math.random() < 0.1 // 10% chance per scan
    if (randomDetection) {
      // Return a mock ticket ID or claim URL
      return `ticket-${Date.now()}`
    }
    return null
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Camera Error</h3>
        <p className="text-textSecondary mb-4">{error}</p>
        <button
          onClick={startScanning}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="relative">
      <div className="relative bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-64 object-cover"
          playsInline
          muted
        />
        
        {/* Scanning overlay */}
        <div className="absolute inset-0 border-2 border-primary/30 rounded-lg">
          <div className="absolute inset-4 border-2 border-dashed border-white/50 rounded-lg flex items-center justify-center">
            <div className="text-white text-center">
              <Camera className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm">Position QR code in frame</p>
            </div>
          </div>
        </div>

        {/* Scanning indicator */}
        {isScanning && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
            Scanning...
          </div>
        )}
      </div>

      {/* Hidden canvas for image processing */}
      <canvas
        ref={canvasRef}
        className="hidden"
      />

      <div className="mt-4 text-center">
        <p className="text-sm text-textSecondary">
          Hold steady and ensure the QR code is clearly visible
        </p>
      </div>
    </div>
  )
}