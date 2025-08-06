"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Sun, Moon, Camera, X, Info, Sparkles, TrendingUp, DollarSign } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export default function CreateCoinPage() {
  const router = useRouter()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    description: "",
    initialSupply: "",
    price: "",
    isPublic: true,
    category: "",
  })

  // Dark mode management
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme")
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

      if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        setIsDarkMode(true)
        document.documentElement.classList.add("dark")
      } else {
        setIsDarkMode(false)
        document.documentElement.classList.remove("dark")
      }
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)

    if (newDarkMode) {
      document.documentElement.classList.add("dark")
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", "dark")
      }
    } else {
      document.documentElement.classList.remove("dark")
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", "light")
      }
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    // Redirect back to home or show success message
    router.push("/")
  }

  const categories = [
    {
      id: "art",
      label: "Art & Design",
      color: "bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200",
    },
    { id: "music", label: "Music", color: "bg-pink-100 dark:bg-pink-900/40 text-pink-800 dark:text-pink-200" },
    { id: "gaming", label: "Gaming", color: "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200" },
    { id: "sports", label: "Sports", color: "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200" },
    {
      id: "tech",
      label: "Technology",
      color: "bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-200",
    },
    { id: "lifestyle", label: "Lifestyle", color: "bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200" },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1517] transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-[#1a1517] border-b border-gray-200 dark:border-[#2c2022] transition-colors duration-300">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2c2022]"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 dark:bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:block">Pinterest</span>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full p-0 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2c2022]"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Your Coin</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Launch your own cryptocurrency and start building your community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form Fields */}
            <div className="space-y-6">
              {/* Image Upload */}
              <Card className="border border-gray-200 dark:border-[#2c2022] bg-white dark:bg-[#211a1c]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Coin Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-[#2c2022] rounded-2xl cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2c2022] transition-colors duration-200"
                    >
                      {selectedImage ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={selectedImage || "/placeholder.svg"}
                            alt="Coin preview"
                            fill
                            className="object-cover rounded-2xl"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 text-white p-0"
                            onClick={(e) => {
                              e.preventDefault()
                              setSelectedImage(null)
                            }}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">Upload coin image</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                        </div>
                      )}
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Basic Information */}
              <Card className="border border-gray-200 dark:border-[#2c2022] bg-white dark:bg-[#211a1c]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Coin Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="e.g., My Awesome Coin"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="mt-1 bg-white dark:bg-[#2c2022] border-gray-200 dark:border-[#2c2022]"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="symbol" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Symbol *
                    </Label>
                    <Input
                      id="symbol"
                      type="text"
                      placeholder="e.g., MAC"
                      value={formData.symbol}
                      onChange={(e) => handleInputChange("symbol", e.target.value.toUpperCase())}
                      className="mt-1 bg-white dark:bg-[#2c2022] border-gray-200 dark:border-[#2c2022]"
                      maxLength={6}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Tell people about your coin..."
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      className="mt-1 bg-white dark:bg-[#2c2022] border-gray-200 dark:border-[#2c2022] resize-none"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Category Selection */}
              <Card className="border border-gray-200 dark:border-[#2c2022] bg-white dark:bg-[#211a1c]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        type="button"
                        variant="ghost"
                        onClick={() => handleInputChange("category", category.id)}
                        className={`${category.color} hover:opacity-80 transition-all duration-200 ${
                          formData.category === category.id ? "ring-2 ring-red-500 dark:ring-red-400" : ""
                        } p-3 rounded-xl font-medium text-sm`}
                      >
                        {category.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Settings & Preview */}
            <div className="space-y-6">
              {/* Token Economics */}
              <Card className="border border-gray-200 dark:border-[#2c2022] bg-white dark:bg-[#211a1c]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Token Economics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="supply" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Initial Supply
                    </Label>
                    <Input
                      id="supply"
                      type="number"
                      placeholder="1000000"
                      value={formData.initialSupply}
                      onChange={(e) => handleInputChange("initialSupply", e.target.value)}
                      className="mt-1 bg-white dark:bg-[#2c2022] border-gray-200 dark:border-[#2c2022]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="price" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Initial Price (ETH)
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.000001"
                      placeholder="0.001"
                      value={formData.price}
                      onChange={(e) => handleInputChange("price", e.target.value)}
                      className="mt-1 bg-white dark:bg-[#2c2022] border-gray-200 dark:border-[#2c2022]"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Public Trading</Label>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Allow others to buy and sell your coin
                      </p>
                    </div>
                    <Switch
                      checked={formData.isPublic}
                      onCheckedChange={(checked) => handleInputChange("isPublic", checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Preview */}
              <Card className="border border-gray-200 dark:border-[#2c2022] bg-white dark:bg-[#211a1c]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 dark:bg-[#2c2022] rounded-2xl p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-gray-200 dark:bg-[#332629] rounded-xl flex items-center justify-center overflow-hidden">
                        {selectedImage ? (
                          <Image
                            src={selectedImage || "/placeholder.svg"}
                            alt="Preview"
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        ) : (
                          <Camera className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {formData.name || "Your Coin Name"}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">${formData.symbol || "SYMBOL"}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {formData.description || "Your coin description will appear here..."}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-3 h-3 text-green-500" />
                            <span className="text-xs text-green-500 font-medium">{formData.price || "0.001"} ETH</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-400">New</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Launch Info */}
              <Card className="border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-1">Launch Fee</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Creating a coin costs 0.01 ETH plus gas fees. This helps prevent spam and supports the platform.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-6">
            <Button
              type="submit"
              className="px-8 py-3 bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white rounded-full font-semibold text-lg"
              disabled={!formData.name || !formData.symbol}
            >
              Create Coin (0.01 ETH)
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
