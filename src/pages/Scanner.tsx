import React, { useState, useRef, useEffect } from 'react'
import QrScanner from 'qr-scanner'
import { Camera, Check, X, AlertCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { useEventContext } from '../context/EventContext'
import { formatDate } from '../lib/utils'

export function Scanner() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [scanner, setScanner] = useState<QrScanner | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<any>(null)
  const [error, setError] = useState<string>('')
  const { scanTicket, markTicketScanned } = useEventContext()

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.destroy()
      }
    }
  }, [scanner])

  const startScanning = async () => {
    if (!videoRef.current) return

    try {
      const qrScanner = new QrScanner(
        videoRef.current,
        (result) => {
          const scanData = scanTicket(result.data)
          setScanResult(scanData)
          
          if (scanData.isValid && scanData.ticket) {
            markTicketScanned(scanData.ticket.ticketId)
          }
          
          stopScanning()
        },
        {
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      )

      await qrScanner.start()
      setScanner(qrScanner)
      setIsScanning(true)
      setError('')
      setScanResult(null)
    } catch (err) {
      setError('Failed to start camera. Please ensure camera permissions are granted.')
      console.error('Scanner error:', err)
    }
  }

  const stopScanning = () => {
    if (scanner) {
      scanner.stop()
      scanner.destroy()
      setScanner(null)
    }
    setIsScanning(false)
  }

  const resetScanner = () => {
    setScanResult(null)
    setError('')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-display mb-2">Ticket Scanner</h1>
        <p className="text-body text-textSecondary">
          Scan QR codes to verify ticket authenticity
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Camera Scanner
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              style={{ display: isScanning ? 'block' : 'none' }}
            />
            
            {!isScanning && !scanResult && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <Camera className="h-16 w-16 text-textSecondary mx-auto mb-4" />
                  <p className="text-textSecondary">Camera preview will appear here</p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            {!isScanning ? (
              <Button onClick={startScanning} className="flex-1">
                Start Scanning
              </Button>
            ) : (
              <Button onClick={stopScanning} variant="destructive" className="flex-1">
                Stop Scanning
              </Button>
            )}
            
            {scanResult && (
              <Button onClick={resetScanner} variant="outline">
                Scan Another
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scan Result */}
      {scanResult && (
        <Card className={`border-2 ${
          scanResult.isValid ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
        }`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {scanResult.isValid ? (
                <Check className="h-5 w-5 text-green-600" />
              ) : (
                <X className="h-5 w-5 text-red-600" />
              )}
              <span className={scanResult.isValid ? 'text-green-700' : 'text-red-700'}>
                {scanResult.isValid ? 'Valid Ticket' : 'Invalid Ticket'}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className={`font-medium ${
                scanResult.isValid ? 'text-green-700' : 'text-red-700'
              }`}>
                {scanResult.message}
              </p>

              {scanResult.event && (
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium">Event: </span>
                    <span className="text-sm">{scanResult.event.eventName}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Date: </span>
                    <span className="text-sm">{formatDate(scanResult.event.eventDate)}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Location: </span>
                    <span className="text-sm">{scanResult.event.eventLocation}</span>
                  </div>
                </div>
              )}

              {scanResult.ticket && (
                <div className="space-y-2 pt-2 border-t">
                  <div>
                    <span className="text-sm font-medium">Ticket ID: </span>
                    <span className="text-sm font-mono">
                      {scanResult.ticket.ticketId.slice(0, 16)}...
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Holder: </span>
                    <span className="text-sm font-mono">
                      {scanResult.ticket.mintedToWallet.slice(0, 8)}...{scanResult.ticket.mintedToWallet.slice(-8)}
                    </span>
                  </div>
                  {scanResult.ticket.scannedAt && (
                    <div>
                      <span className="text-sm font-medium">Previously scanned: </span>
                      <span className="text-sm">{formatDate(scanResult.ticket.scannedAt)}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Scan</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-textSecondary">
            <li>Click "Start Scanning" to activate your camera</li>
            <li>Point your camera at the ticket's QR code</li>
            <li>Wait for the scanner to automatically detect and verify the ticket</li>
            <li>View the scan result and ticket details</li>
            <li>Click "Scan Another" to continue with the next ticket</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}