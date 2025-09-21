"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Shield,
  LogOut,
  ArrowLeft,
  QrCode,
  Nfc,
  Scan,
  CheckCircle,
  AlertCircle,
  Building,
  Phone,
  Globe,
  MapPin,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ScannedCard {
  id: string
  type: "nfc" | "qr"
  ownerName: string
  title: string
  company?: string
  position?: string
  phone?: string
  email?: string
  website?: string
  location?: string
  verificationLevel: "basic" | "verified" | "premium"
  cardanoAddress: string
  issuedDate: string
  expiryDate?: string
  verified: boolean
  metadata?: {
    lastScanned: string
    scanCount: number
  }
}

interface AppUser {
  id: string
  email: string
  name: string
  verified: boolean
}

export default function ScannerPage() {
  const [user, setUser] = useState<AppUser | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanType, setScanType] = useState<"nfc" | "qr" | null>(null)
  const [scannedCard, setScannedCard] = useState<ScannedCard | null>(null)
  const [isResultDialogOpen, setIsResultDialogOpen] = useState(false)
  const [scanHistory, setScanHistory] = useState<ScannedCard[]>([])
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const userData = localStorage.getItem("mulucard_user")
    if (!userData) {
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Load scan history from localStorage
    const savedHistory = localStorage.getItem("mulucard_scan_history")
    if (savedHistory) {
      setScanHistory(JSON.parse(savedHistory))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("mulucard_user")
    router.push("/")
  }

  const simulateCardScan = async (type: "nfc" | "qr") => {
    setIsScanning(true)
    setScanType(type)

    // Simulate scanning delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock scanned card data
    const mockCards: ScannedCard[] = [
      {
        id: "1",
        type: type,
        ownerName: "Sarah Johnson",
        title: "Senior Software Engineer",
        company: "TechCorp Africa",
        position: "Senior Software Engineer",
        phone: "+254-700-555-0123",
        email: "sarah.johnson@techcorp.co.ke",
        website: "https://techcorp.co.ke",
        location: "Nairobi, Kenya",
        verificationLevel: "premium",
        cardanoAddress:
          "addr1qx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqnqvs8",
        issuedDate: "2024-01-10",
        expiryDate: "2025-01-10",
        verified: true,
        metadata: {
          lastScanned: new Date().toISOString(),
          scanCount: 15,
        },
      },
      {
        id: "2",
        type: type,
        ownerName: "Michael Ochieng",
        title: "Event Coordinator",
        company: "Cardano Summit 2024",
        position: "Event Coordinator",
        phone: "+254-700-555-0456",
        email: "michael@cardanosummit.com",
        location: "Addis Ababa, Ethiopia",
        verificationLevel: "verified",
        cardanoAddress:
          "addr1qy8ac7qqy0vtulyl7wntmsxc6wex80gvcyjy3cxeqxru5dhtwzxv8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqtqvs8",
        issuedDate: "2024-01-05",
        verified: true,
        metadata: {
          lastScanned: new Date().toISOString(),
          scanCount: 8,
        },
      },
      {
        id: "3",
        type: type,
        ownerName: "Amara Tadesse",
        title: "Blockchain Developer",
        company: "DeFi Solutions Ltd",
        position: "Blockchain Developer",
        phone: "+251-911-555-0789",
        email: "amara@defisolutions.et",
        website: "https://defisolutions.et",
        location: "Addis Ababa, Ethiopia",
        verificationLevel: "basic",
        cardanoAddress:
          "addr1qz9ac7qqy0vtulyl7wntmsxc6wex80gvcyjy3cxeqxru5dhtwzxv8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqtqvs8",
        issuedDate: "2024-01-20",
        verified: false,
        metadata: {
          lastScanned: new Date().toISOString(),
          scanCount: 3,
        },
      },
    ]

    const randomCard = mockCards[Math.floor(Math.random() * mockCards.length)]
    setScannedCard(randomCard)
    setIsScanning(false)
    setIsResultDialogOpen(true)

    // Add to scan history
    const updatedHistory = [randomCard, ...scanHistory.slice(0, 9)] // Keep last 10 scans
    setScanHistory(updatedHistory)
    localStorage.setItem("mulucard_scan_history", JSON.stringify(updatedHistory))

    toast({
      title: "Card scanned successfully",
      description: `Verified ${randomCard.ownerName}'s digital identity`,
    })
  }

  const getVerificationColor = (level: string) => {
    switch (level) {
      case "premium":
        return "bg-purple-600"
      case "verified":
        return "bg-blue-600"
      default:
        return "bg-slate-600"
    }
  }

  const getVerificationIcon = (verified: boolean) => {
    return verified ? (
      <CheckCircle className="h-4 w-4 text-green-400" />
    ) : (
      <AlertCircle className="h-4 w-4 text-yellow-400" />
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="text-slate-300 hover:text-white hover:bg-slate-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-white">MuluCard</span>
              <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold">Pro</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-600 text-white">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-white text-sm">{user.name}</span>
              {user.verified && <Shield className="h-4 w-4 text-green-400" />}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-slate-300 hover:text-white hover:bg-slate-700"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Card Scanner</h1>
          <p className="text-blue-200">Scan NFC or QR codes to verify digital identity cards</p>
        </div>

        {/* Scanner Interface */}
        <div className="max-w-2xl mx-auto mb-8">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="text-center">
              <CardTitle className="text-white flex items-center justify-center gap-2">
                <Scan className="h-6 w-6 text-blue-400" />
                Identity Verification Scanner
              </CardTitle>
              <CardDescription className="text-slate-300">
                Choose your scanning method to verify blockchain-backed credentials
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!isScanning ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    onClick={() => simulateCardScan("nfc")}
                    className="h-32 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 flex flex-col items-center justify-center gap-3"
                  >
                    <Nfc className="h-12 w-12" />
                    <div className="text-center">
                      <p className="font-semibold">NFC Scan</p>
                      <p className="text-sm opacity-90">Tap card to device</p>
                    </div>
                  </Button>

                  <Button
                    onClick={() => simulateCardScan("qr")}
                    className="h-32 bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 flex flex-col items-center justify-center gap-3"
                  >
                    <QrCode className="h-12 w-12" />
                    <div className="text-center">
                      <p className="font-semibold">QR Scan</p>
                      <p className="text-sm opacity-90">Scan QR code</p>
                    </div>
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="relative">
                    <div className="w-24 h-24 mx-auto mb-4 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    {scanType === "nfc" ? (
                      <Nfc className="h-8 w-8 text-blue-400 absolute top-8 left-1/2 transform -translate-x-1/2" />
                    ) : (
                      <QrCode className="h-8 w-8 text-purple-400 absolute top-8 left-1/2 transform -translate-x-1/2" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {scanType === "nfc" ? "Scanning NFC Card..." : "Scanning QR Code..."}
                  </h3>
                  <p className="text-slate-300">
                    {scanType === "nfc" ? "Hold your device near the NFC card" : "Point your camera at the QR code"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Scan History */}
        {scanHistory.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Scans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scanHistory.slice(0, 6).map((card, index) => (
                <Card
                  key={`${card.id}-${index}`}
                  className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-slate-700 rounded-lg">
                        {card.type === "nfc" ? (
                          <Nfc className="h-5 w-5 text-blue-400" />
                        ) : (
                          <QrCode className="h-5 w-5 text-purple-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold">{card.ownerName}</h3>
                          {getVerificationIcon(card.verified)}
                        </div>
                        <p className="text-slate-300 text-sm">{card.title}</p>
                        {card.company && <p className="text-slate-400 text-sm">{card.company}</p>}
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={`${getVerificationColor(card.verificationLevel)} text-white text-xs`}>
                            {card.verificationLevel}
                          </Badge>
                          <span className="text-slate-400 text-xs">
                            {new Date(card.metadata?.lastScanned || "").toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Scan Result Dialog */}
        <Dialog open={isResultDialogOpen} onOpenChange={setIsResultDialogOpen}>
          <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
            {scannedCard && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {scannedCard.type === "nfc" ? (
                      <Nfc className="h-5 w-5 text-blue-400" />
                    ) : (
                      <QrCode className="h-5 w-5 text-purple-400" />
                    )}
                    Identity Verification Result
                  </DialogTitle>
                  <DialogDescription className="text-slate-300">
                    Blockchain-verified digital identity card
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Verification Status */}
                  <div className="flex items-center justify-center gap-2 p-4 bg-slate-700/50 rounded-lg">
                    {scannedCard.verified ? (
                      <>
                        <CheckCircle className="h-6 w-6 text-green-400" />
                        <span className="text-green-400 font-semibold">Identity Verified</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-6 w-6 text-yellow-400" />
                        <span className="text-yellow-400 font-semibold">Verification Pending</span>
                      </>
                    )}
                  </div>

                  {/* Card Preview */}
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-lg text-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">MuluCard</span>
                        <span className="bg-white/20 px-2 py-1 rounded text-xs">Pro</span>
                      </div>
                      <Badge className={`${getVerificationColor(scannedCard.verificationLevel)} text-white`}>
                        {scannedCard.verificationLevel}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold">{scannedCard.ownerName}</h3>
                      <p className="text-blue-100">{scannedCard.title}</p>
                      {scannedCard.company && <p className="text-blue-200">{scannedCard.company}</p>}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {scannedCard.email && (
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-300 text-sm">{scannedCard.email}</span>
                      </div>
                    )}
                    {scannedCard.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-300 text-sm">{scannedCard.phone}</span>
                      </div>
                    )}
                    {scannedCard.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-slate-400" />
                        <span className="text-blue-400 text-sm">{scannedCard.website}</span>
                      </div>
                    )}
                    {scannedCard.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-300 text-sm">{scannedCard.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Blockchain Information */}
                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Blockchain Verification</h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-slate-400 text-sm">Cardano Address:</span>
                        <p className="text-white text-sm font-mono bg-slate-700/50 p-2 rounded break-all">
                          {scannedCard.cardanoAddress}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-slate-400 text-sm">Issued:</span>
                          <p className="text-white text-sm">{scannedCard.issuedDate}</p>
                        </div>
                        {scannedCard.expiryDate && (
                          <div>
                            <span className="text-slate-400 text-sm">Expires:</span>
                            <p className="text-white text-sm">{scannedCard.expiryDate}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
