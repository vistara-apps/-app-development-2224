import React, { useState } from 'react'
import { QrCode, CheckCircle, XCircle, Camera } from 'lucide-react'
import { QRScanner } from '../components/scanner/QRScanner'
import { useVerifyTicket } from '../hooks/useTickets'

export function ScannerPage() {
  const [scanning, setScanning] = useState(false)
  const [lastScanResult, setLastScanResult] = useState<{
    success: boolean
    message: string
    ticketData?: any
  } | null>(null)
  
  const verifyTicketMutation = useVerifyTicket()

  const handleScan = async (data: string) => {
    try {
      setScanning(false)
      
      // Parse QR code data (could be ticket ID or claim URL)
      let ticketId = data
      if (data.includes('/claim/')) {
        // Extract ticket ID from claim URL if needed
        ticketId = data.split('/claim/')[1]
      }
      
      const result = await verifyTicketMutation.mutateAsync(ticketId)
      
      setLastScanResult({
        success: true,
        message: 'Valid ticket! Entry granted.',
        ticketData: result
      })
    } catch (error) {
      setLastScanResult({
        success: false,
        message: 'Invalid or already used ticket.',
      })
    }
  }

  const handleScanError = (error: string) => {
    console.error('Scan error:', error)
    setLastScanResult({
      success: false,
      message: 'Failed to scan QR code. Please try again.',
    })
  }

  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-4">Ticket Scanner</h1>
          <p className="text-textSecondary">
            Scan ticket QR codes to verify authenticity and grant entry
          </p>
        </div>

        {/* Scanner Interface */}
        <div className="card mb-6">
          {!scanning ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Ready to Scan</h3>
              <p className="text-textSecondary mb-6">
                Click the button below to start scanning tickets
              </p>
              <button
                onClick={() => setScanning(true)}
                className="btn-primary"
              >
                <QrCode className="h-4 w-4 mr-2" />
                Start Scanner
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Scanning...</h3>
                <button
                  onClick={() => setScanning(false)}
                  className="btn-outline"
                >
                  Stop
                </button>
              </div>
              <QRScanner
                onScan={handleScan}
                onError={handleScanError}
              />
            </div>
          )}
        </div>

        {/* Last Scan Result */}
        {lastScanResult && (
          <div className={`card ${lastScanResult.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <div className="flex items-start space-x-3">
              {lastScanResult.success ? (
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5" />
              ) : (
                <XCircle className="h-6 w-6 text-red-600 mt-0.5" />
              )}
              <div className="flex-1">
                <h3 className={`font-semibold ${lastScanResult.success ? 'text-green-900' : 'text-red-900'}`}>
                  {lastScanResult.success ? 'Valid Ticket' : 'Invalid Ticket'}
                </h3>
                <p className={`text-sm ${lastScanResult.success ? 'text-green-700' : 'text-red-700'}`}>
                  {lastScanResult.message}
                </p>
                {lastScanResult.ticketData && (
                  <div className="mt-2 text-sm text-green-700">
                    <p>Ticket ID: {lastScanResult.ticketData.ticketId}</p>
                    <p>Event: {lastScanResult.ticketData.eventName}</p>
                    <p>Holder: {lastScanResult.ticketData.mintedToWallet?.substring(0, 8)}...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="card bg-muted">
          <h3 className="text-lg font-semibold mb-3">Instructions</h3>
          <ul className="space-y-2 text-sm text-textSecondary">
            <li>• Hold the device steady and point the camera at the QR code</li>
            <li>• Ensure good lighting for better scanning accuracy</li>
            <li>• Valid tickets will show a green confirmation</li>
            <li>• Invalid or used tickets will show a red warning</li>
            <li>• Each ticket can only be scanned once for entry</li>
          </ul>
        </div>
      </div>
    </div>
  )
}