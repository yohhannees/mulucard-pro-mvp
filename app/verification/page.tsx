"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  LogOut,
  ArrowLeft,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Camera,
  CreditCard,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface User {
  id: string
  email: string
  name: string
  verified: boolean
}

interface VerificationStep {
  id: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed" | "failed"
  required: boolean
}

interface VerificationDocument {
  id: string
  type: "id" | "proof_of_address" | "selfie" | "business_license"
  name: string
  status: "pending" | "approved" | "rejected"
  uploadedAt: string
  notes?: string
}

export default function VerificationPage() {
  const [user, setUser] = useState<User | null>(null)
  const [verificationSteps, setVerificationSteps] = useState<VerificationStep[]>([])
  const [documents, setDocuments] = useState<VerificationDocument[]>([])
  const [isUploading, setIsUploading] = useState(false)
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

    // Initialize verification steps
    setVerificationSteps([
      {
        id: "1",
        title: "Identity Verification",
        description: "Upload government-issued ID document",
        status: "completed",
        required: true,
      },
      {
        id: "2",
        title: "Proof of Address",
        description: "Upload utility bill or bank statement",
        status: "completed",
        required: true,
      },
      {
        id: "3",
        title: "Selfie Verification",
        description: "Take a selfie holding your ID document",
        status: "in-progress",
        required: true,
      },
      {
        id: "4",
        title: "Cardano Wallet Connection",
        description: "Connect your Cardano wallet for blockchain verification",
        status: "pending",
        required: true,
      },
      {
        id: "5",
        title: "Business Verification",
        description: "Upload business license (optional for professional cards)",
        status: "pending",
        required: false,
      },
    ])

    // Mock documents
    setDocuments([
      {
        id: "1",
        type: "id",
        name: "National_ID_Front.jpg",
        status: "approved",
        uploadedAt: "2024-01-15T10:30:00Z",
        notes: "Document verified successfully",
      },
      {
        id: "2",
        type: "proof_of_address",
        name: "Utility_Bill_Jan2024.pdf",
        status: "approved",
        uploadedAt: "2024-01-15T11:15:00Z",
      },
      {
        id: "3",
        type: "selfie",
        name: "Selfie_Verification.jpg",
        status: "pending",
        uploadedAt: "2024-01-16T09:20:00Z",
        notes: "Under review by verification team",
      },
    ])
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("mulucard_user")
    router.push("/")
  }

  const handleFileUpload = async (type: string) => {
    setIsUploading(true)

    // Simulate file upload
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newDocument: VerificationDocument = {
      id: Date.now().toString(),
      type: type as any,
      name: `${type}_document_${Date.now()}.jpg`,
      status: "pending",
      uploadedAt: new Date().toISOString(),
    }

    setDocuments([...documents, newDocument])
    setIsUploading(false)

    toast({
      title: "Document uploaded",
      description: "Your document has been submitted for verification",
    })
  }

  const getStepIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case "in-progress":
        return <Clock className="h-5 w-5 text-yellow-400" />
      case "failed":
        return <AlertCircle className="h-5 w-5 text-red-400" />
      default:
        return <Clock className="h-5 w-5 text-slate-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "completed":
        return "bg-green-600"
      case "pending":
      case "in-progress":
        return "bg-yellow-600"
      case "rejected":
      case "failed":
        return "bg-red-600"
      default:
        return "bg-slate-600"
    }
  }

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "id":
        return <CreditCard className="h-5 w-5 text-blue-400" />
      case "selfie":
        return <Camera className="h-5 w-5 text-purple-400" />
      default:
        return <FileText className="h-5 w-5 text-slate-400" />
    }
  }

  const completedSteps = verificationSteps.filter((step) => step.status === "completed").length
  const totalSteps = verificationSteps.filter((step) => step.required).length
  const progressPercentage = (completedSteps / totalSteps) * 100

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Profile Verification</h1>
          <p className="text-blue-200">Complete your identity verification to unlock premium features</p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-slate-800/50 border-slate-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-400" />
              Verification Progress
            </CardTitle>
            <CardDescription className="text-slate-300">
              {completedSteps} of {totalSteps} required steps completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progressPercentage} className="h-2" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{Math.round(progressPercentage)}% Complete</span>
                <Badge className={`${progressPercentage === 100 ? "bg-green-600" : "bg-blue-600"} text-white`}>
                  {progressPercentage === 100 ? "Verified" : "In Progress"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Verification Steps */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Verification Steps</h2>

            {verificationSteps.map((step, index) => (
              <Card key={step.id} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-700">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-white text-lg">{step.title}</CardTitle>
                        {getStepIcon(step.status)}
                        {step.required && (
                          <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                            Required
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-slate-300">{step.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                {step.status === "pending" && (
                  <CardContent>
                    <Button
                      onClick={() => handleFileUpload(step.id)}
                      disabled={isUploading}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {isUploading ? "Uploading..." : "Upload Document"}
                    </Button>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* Uploaded Documents */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Uploaded Documents</h2>

            {documents.length === 0 ? (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8 text-center">
                  <FileText className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-300">No documents uploaded yet</p>
                  <p className="text-slate-400 text-sm">Start by uploading your identity document</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => (
                  <Card key={doc.id} className="bg-slate-800/50 border-slate-700">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        {getDocumentIcon(doc.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-white font-medium">{doc.name}</p>
                            <Badge className={`${getStatusColor(doc.status)} text-white text-xs`}>{doc.status}</Badge>
                          </div>
                          <p className="text-slate-400 text-sm">
                            Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                          </p>
                          {doc.notes && <p className="text-slate-300 text-sm mt-2">{doc.notes}</p>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Cardano Wallet Connection */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-400" />
                  Cardano Wallet Connection
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Connect your Cardano wallet to enable blockchain verification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-700/50 rounded-lg">
                    <p className="text-slate-300 text-sm mb-2">Wallet Address:</p>
                    <p className="text-white font-mono text-sm break-all">
                      addr1qx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj0vs2qd4a6gtmk4l3zcjqnqvs8
                    </p>
                  </div>
                  <Badge className="bg-green-600 text-white">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
