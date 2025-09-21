"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Shield, QrCode, Nfc, LogOut, Plus, Eye, Settings, Trash2, ArrowLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface User {
  id: string
  email: string
  name: string
  verified: boolean
}

interface DigitalCard {
  id: string
  type: "nfc" | "qr"
  title: string
  description: string
  status: "active" | "inactive"
  verificationLevel: "basic" | "verified" | "premium"
  createdAt: string
  cardanoAddress?: string
  metadata?: {
    company?: string
    position?: string
    phone?: string
    website?: string
  }
}

export default function CardsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [cards, setCards] = useState<DigitalCard[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<DigitalCard | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Form state for creating new cards
  const [newCard, setNewCard] = useState({
    type: "nfc" as "nfc" | "qr",
    title: "",
    description: "",
    company: "",
    position: "",
    phone: "",
    website: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("mulucard_user")
    if (!userData) {
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Load cards from localStorage or use mock data
    const savedCards = localStorage.getItem("mulucard_cards")
    if (savedCards) {
      setCards(JSON.parse(savedCards))
    } else {
      const mockCards = [
        {
          id: "1",
          type: "nfc" as const,
          title: "Professional ID Card",
          description: "Cardano-verified professional identity",
          status: "active" as const,
          verificationLevel: "verified" as const,
          createdAt: "2024-01-15",
          cardanoAddress:
            "addr1qx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqnqvs8",
          metadata: {
            company: "Tech Solutions Ltd",
            position: "Senior Developer",
            phone: "+254-700-123456",
            website: "https://techsolutions.co.ke",
          },
        },
        {
          id: "2",
          type: "qr" as const,
          title: "Event Access Card",
          description: "Blockchain-backed event credentials",
          status: "active" as const,
          verificationLevel: "premium" as const,
          createdAt: "2024-01-10",
          cardanoAddress:
            "addr1qy8ac7qqy0vtulyl7wntmsxc6wex80gvcyjy3cxeqxru5dhtwzxv8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqtqvs8",
          metadata: {
            company: "Cardano Summit 2024",
            position: "VIP Attendee",
            phone: "+254-700-789012",
          },
        },
      ]
      setCards(mockCards)
      localStorage.setItem("mulucard_cards", JSON.stringify(mockCards))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("mulucard_user")
    router.push("/")
  }

  const handleCreateCard = () => {
    if (!newCard.title || !newCard.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const card: DigitalCard = {
      id: Date.now().toString(),
      type: newCard.type,
      title: newCard.title,
      description: newCard.description,
      status: "active",
      verificationLevel: "basic",
      createdAt: new Date().toISOString().split("T")[0],
      cardanoAddress: `addr1qx${Math.random().toString(36).substring(2, 50)}`,
      metadata: {
        company: newCard.company,
        position: newCard.position,
        phone: newCard.phone,
        website: newCard.website,
      },
    }

    const updatedCards = [...cards, card]
    setCards(updatedCards)
    localStorage.setItem("mulucard_cards", JSON.stringify(updatedCards))

    setIsCreateDialogOpen(false)
    setNewCard({
      type: "nfc",
      title: "",
      description: "",
      company: "",
      position: "",
      phone: "",
      website: "",
    })

    toast({
      title: "Card created successfully",
      description: "Your new digital identity card is ready",
    })
  }

  const handleDeleteCard = (cardId: string) => {
    const updatedCards = cards.filter((card) => card.id !== cardId)
    setCards(updatedCards)
    localStorage.setItem("mulucard_cards", JSON.stringify(updatedCards))

    toast({
      title: "Card deleted",
      description: "The digital card has been removed",
    })
  }

  const toggleCardStatus = (cardId: string) => {
    const updatedCards = cards.map((card) =>
      card.id === cardId
        ? { ...card, status: card.status === "active" ? ("inactive" as const) : ("active" as const) }
        : card,
    )
    setCards(updatedCards)
    localStorage.setItem("mulucard_cards", JSON.stringify(updatedCards))
  }

  if (!user) return null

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

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-600" : "bg-slate-600"
  }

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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Digital Identity Cards</h1>
            <p className="text-blue-200">Manage your blockchain-verified cards and credentials</p>
          </div>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Create New Card
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white">
              <DialogHeader>
                <DialogTitle>Create New Digital Card</DialogTitle>
                <DialogDescription className="text-slate-300">
                  Create a new blockchain-verified identity card
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Card Type</Label>
                    <Select
                      value={newCard.type}
                      onValueChange={(value: "nfc" | "qr") => setNewCard({ ...newCard, type: value })}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        <SelectItem value="nfc">NFC Card</SelectItem>
                        <SelectItem value="qr">QR Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Title *</Label>
                    <Input
                      value={newCard.title}
                      onChange={(e) => setNewCard({ ...newCard, title: e.target.value })}
                      className="bg-slate-700 border-slate-600"
                      placeholder="Professional ID Card"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Textarea
                    value={newCard.description}
                    onChange={(e) => setNewCard({ ...newCard, description: e.target.value })}
                    className="bg-slate-700 border-slate-600"
                    placeholder="Cardano-verified professional identity"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input
                      value={newCard.company}
                      onChange={(e) => setNewCard({ ...newCard, company: e.target.value })}
                      className="bg-slate-700 border-slate-600"
                      placeholder="Your Company"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Position</Label>
                    <Input
                      value={newCard.position}
                      onChange={(e) => setNewCard({ ...newCard, position: e.target.value })}
                      className="bg-slate-700 border-slate-600"
                      placeholder="Your Position"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input
                      value={newCard.phone}
                      onChange={(e) => setNewCard({ ...newCard, phone: e.target.value })}
                      className="bg-slate-700 border-slate-600"
                      placeholder="+254-700-123456"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Website</Label>
                    <Input
                      value={newCard.website}
                      onChange={(e) => setNewCard({ ...newCard, website: e.target.value })}
                      className="bg-slate-700 border-slate-600"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleCreateCard}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Create Card
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card key={card.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {card.type === "nfc" ? (
                      <Nfc className="h-5 w-5 text-blue-400" />
                    ) : (
                      <QrCode className="h-5 w-5 text-purple-400" />
                    )}
                    <CardTitle className="text-white text-lg">{card.title}</CardTitle>
                  </div>
                  <Badge className={`${getStatusColor(card.status)} text-white`}>{card.status}</Badge>
                </div>
                <CardDescription className="text-slate-300">{card.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className={`${getVerificationColor(card.verificationLevel)} text-white`}>
                      {card.verificationLevel}
                    </Badge>
                    <p className="text-xs text-slate-400">Created: {card.createdAt}</p>
                  </div>

                  {card.metadata && (
                    <div className="space-y-1">
                      {card.metadata.company && <p className="text-xs text-slate-300">{card.metadata.company}</p>}
                      {card.metadata.position && <p className="text-xs text-slate-400">{card.metadata.position}</p>}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-slate-300 hover:text-white flex-1"
                      onClick={() => {
                        setSelectedCard(card)
                        setIsViewDialogOpen(true)
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-slate-300 hover:text-white"
                      onClick={() => toggleCardStatus(card.id)}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => handleDeleteCard(card.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Card Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
            {selectedCard && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {selectedCard.type === "nfc" ? (
                      <Nfc className="h-5 w-5 text-blue-400" />
                    ) : (
                      <QrCode className="h-5 w-5 text-purple-400" />
                    )}
                    {selectedCard.title}
                  </DialogTitle>
                  <DialogDescription className="text-slate-300">{selectedCard.description}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Card Preview */}
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-lg text-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">MuluCard</span>
                        <span className="bg-white/20 px-2 py-1 rounded text-xs">Pro</span>
                      </div>
                      <Badge className={`${getVerificationColor(selectedCard.verificationLevel)} text-white`}>
                        {selectedCard.verificationLevel}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{user?.name}</h3>
                      {selectedCard.metadata?.position && (
                        <p className="text-blue-100">{selectedCard.metadata.position}</p>
                      )}
                      {selectedCard.metadata?.company && (
                        <p className="text-blue-200 text-sm">{selectedCard.metadata.company}</p>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/20">
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-blue-100">
                          {selectedCard.type === "nfc" ? "Tap to verify" : "Scan to verify"}
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded flex items-center justify-center">
                          {selectedCard.type === "nfc" ? <Nfc className="h-6 w-6" /> : <QrCode className="h-6 w-6" />}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-300">Status</Label>
                      <Badge className={`${getStatusColor(selectedCard.status)} text-white w-fit`}>
                        {selectedCard.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-300">Created</Label>
                      <p className="text-white">{selectedCard.createdAt}</p>
                    </div>
                  </div>

                  {selectedCard.cardanoAddress && (
                    <div className="space-y-2">
                      <Label className="text-slate-300">Cardano Address</Label>
                      <p className="text-white text-sm font-mono bg-slate-700/50 p-2 rounded break-all">
                        {selectedCard.cardanoAddress}
                      </p>
                    </div>
                  )}

                  {selectedCard.metadata && (
                    <div className="space-y-4">
                      <Label className="text-slate-300">Contact Information</Label>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedCard.metadata.phone && (
                          <div>
                            <Label className="text-xs text-slate-400">Phone</Label>
                            <p className="text-white">{selectedCard.metadata.phone}</p>
                          </div>
                        )}
                        {selectedCard.metadata.website && (
                          <div>
                            <Label className="text-xs text-slate-400">Website</Label>
                            <p className="text-blue-400">{selectedCard.metadata.website}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
