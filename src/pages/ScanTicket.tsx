import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { QrCode, CheckCircle, XCircle, Camera } from 'lucide-react'
import { mockSolana } from '../lib/solana'

interface ScanResult {
  isValid: boolean
  ticketData?: any
  message: string
}

export function ScanTicket() {
  const [qrInput, setQrInput] = useState('')
  const [scanning, setScanning] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)

  const handleScan = async () => {
    if (!qrInput.trim()) return

    setScanning(true)
    setScanResult(null)

    try {
      // Parse QR code data
      const qrData = mockSolana.parseQRCodeData(qrInput)
      
      if (!qrData) {
        setScanResult({
          isValid: false,
          message: 'Invalid QR code format'
        })
        return
      }

      // Verify ticket
      const verification = await mockSolana.verifyTicketNFT(
        qrData.ticketId,
        'mock-wallet-address'
      )

      if (verification.isValid) {
        setScanResult({
          isValid: true,
          ticketData: verification.metadata,
          message: 'Valid ticket - Entry approved'
        })
      } else {
        setScanResult({
          isValid: false,
          message: 'Invalid or already used ticket'
        })
      }
    } catch (error) {
      setScanResult({
        isValid: false,
        message: 'Error verifying ticket'
      })
    } finally {
      setScanning(false)
    }
  }

  const handleCameraAccess = () => {
    // In a real implementation, this would access the device camera
    alert('Camera functionality would be implemented here using libraries like react-qr-scanner or html5-qrcode')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-textPrimary mb-2">Scan Ticket</h1>
        <p className="text-textSecondary">Verify Solana-based NFT tickets</p>
      </div>

      <Card>
        <div className="space-y-6">
          <div className="flex space-x-4">
            <Button 
              variant="outline" 
              onClick={handleCameraAccess}
              className="flex-1 flex items-center justify-center space-x-2"
            >
              <Camera className="h-4 w-4" />
              <span>Use Camera</span>
            </Button>
            <div className="text-textSecondary flex items-center">or</div>
            <div className="flex-1 text-right text-textSecondary">
              Enter QR data manually
            </div>
          </div>

          <Input
            label="QR Code Data"
            type="text"
            placeholder="Paste or enter QR code data"
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            icon={<QrCode className="h-4 w-4" />}
          />

          <Button 
            onClick={handleScan} 
            disabled={!qrInput.trim() || scanning}
            className="w-full"
          >
            {scanning ? 'Verifying...' : 'Scan & Verify'}
          </Button>
        </div>
      </Card>

      {scanResult && (
        <Card className={`border-2 ${
          scanResult.isValid 
            ? 'border-green-200 bg-green-50' 
            : 'border-red-200 bg-red-50'
        }`}>
          <div className="flex items-center space-x-4">
            {scanResult.isValid ? (
              <CheckCircle className="h-8 w-8 text-green-600" />
            ) : (
              <XCircle className="h-8 w-8 text-red-600" />
            )}
            
            <div className="flex-1">
              <h3 className={`text-lg font-semibold ${
                scanResult.isValid ? 'text-green-800' : 'text-red-800'
              }`}>
                {scanResult.isValid ? 'Valid Ticket' : 'Invalid Ticket'}
              </h3>
              <p className={`text-sm ${
                scanResult.isValid ? 'text-green-700' : 'text-red-700'
              }`}>
                {scanResult.message}
              </p>
              
              {scanResult.isValid && scanResult.ticketData && (
                <div className="mt-3 space-y-1">
                  <div className="text-sm text-green-700">
                    <strong>Event:</strong> {scanResult.ticketData.eventName}
                  </div>
                  <div className="text-sm text-green-700">
                    <strong>Type:</strong> {scanResult.ticketData.ticketType}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      <Card className="bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Scanner Instructions</h3>
        <ul className="space-y-2 text-sm text-blue-700">
          <li>• Use the camera to scan QR codes directly from attendee wallets</li>
          <li>• Or manually enter QR code data for verification</li>
          <li>• Each ticket can only be scanned once for entry</li>
          <li>• Verification is done against the Solana blockchain</li>
        </ul>
      </Card>
    </div>
  )
}