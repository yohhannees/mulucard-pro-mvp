"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CreditCard, Shield, QrCode, Nfc, Globe, LogOut, Plus, Eye, Settings, Scan, UserCheck } from "lucide-react"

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
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [cards, setCards] = useState<DigitalCard[]>([])
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("mulucard_user")
    if (!userData) {
      router.push("/")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    // Mock cards data
    setCards([
      {
        id: "1",
        type: "nfc",
        title: "Professional ID Card",
        description: "Cardano-verified professional identity",
        status: "active",
        verificationLevel: "verified",
        createdAt: "2024-01-15",
      },
      {
        id: "2",
        type: "qr",
        title: "Event Access Card",
        description: "Blockchain-backed event credentials",
        status: "active",
        verificationLevel: "premium",
        createdAt: "2024-01-10",
      },
      {
        id: "3",
        type: "nfc",
        title: "Business Card",
        description: "Dynamic networking profile",
        status: "inactive",
        verificationLevel: "basic",
        createdAt: "2024-01-05",
      },
    ])
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("mulucard_user")
    router.push("/")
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
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">MuluCard</span>
            <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold">Pro</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}</h1>
          <p className="text-blue-200">Manage your blockchain-verified digital identity cards</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button
            onClick={() => router.push("/cards")}
            className="h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center justify-center gap-3"
          >
            <CreditCard className="h-6 w-6" />
            <span className="font-semibold">Manage Cards</span>
          </Button>

          <Button
            onClick={() => router.push("/scanner")}
            className="h-16 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 flex items-center justify-center gap-3"
          >
            <Scan className="h-6 w-6" />
            <span className="font-semibold">Scan Cards</span>
          </Button>

          <Button
            onClick={() => router.push("/verification")}
            className="h-16 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 flex items-center justify-center gap-3"
          >
            <UserCheck className="h-6 w-6" />
            <span className="font-semibold">Verification</span>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600/20 rounded-lg">
                  <CreditCard className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{cards.length}</p>
                  <p className="text-slate-400 text-sm">Total Cards</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-600/20 rounded-lg">
                  <Shield className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{cards.filter((c) => c.status === "active").length}</p>
                  <p className="text-slate-400 text-sm">Active Cards</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-600/20 rounded-lg">
                  <Globe className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">2</p>
                  <p className="text-slate-400 text-sm">Verifications</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-600/20 rounded-lg">
                  <QrCode className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">156</p>
                  <p className="text-slate-400 text-sm">Scans Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cards Section */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Your Digital Cards</h2>
          <Button
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            onClick={() => router.push("/cards")}
          >
            <Plus className="h-4 w-4 mr-2" />
            Manage Cards
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.slice(0, 3).map((card) => (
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
                <div className="flex items-center justify-between">
                  <Badge className={`${getVerificationColor(card.verificationLevel)} text-white`}>
                    {card.verificationLevel}
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="text-slate-300 hover:text-white">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-slate-300 hover:text-white">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-2">Created: {card.createdAt}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {cards.length > 3 && (
          <div className="text-center mt-6">
            <Button
              variant="outline"
              onClick={() => router.push("/cards")}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              View All Cards ({cards.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
