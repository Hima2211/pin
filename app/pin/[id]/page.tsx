"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Search,
  Home,
  User,
  Bell,
  Plus,
  Sun,
  Moon,
  Share,
  MoreHorizontal,
  TrendingUp,
  Clock,
  Copy,
  ChevronDown,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data for the pin details
const pinData = {
  id: "1",
  title: "Not me smiling lol",
  image: "/placeholder.svg?height=600&width=800&text=Gym+Mirror+Selfie",
  username: "@ilovemolly4ever",
  userId: "ilovemolly4ever",
  timeAgo: "2m",
  marketCap: 757.53,
  marketCapChange: 48,
  volume24h: 2.3,
  creatorEarnings: 0.02,
  currentPrice: 0.000111,
  balance: 0,
  created: "Aug 5, 2025, 2:37 PM",
  contractAddress: "0x8b44...d500",
  chain: "Base",
  pair: "@ilovemolly4ever",
  mediaType: "JPG",
  holders: 3,
}

// Mock chart data
const chartData = [
  { time: "1H", price: 0.00005 },
  { time: "2H", price: 0.000065 },
  { time: "3H", price: 0.00008 },
  { time: "4H", price: 0.000095 },
  { time: "5H", price: 0.000111 },
]

// Function to generate Dicebear avatar URL
const generateAvatarUrl = (userId: string) => {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}&size=40&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`
}

export default function PinDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showChart, setShowChart] = useState(false)
  const [buyAmount, setBuyAmount] = useState("")
  const [comment, setComment] = useState("")
  const [activeTimeframe, setActiveTimeframe] = useState("1D")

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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const formatPrice = (price: number) => {
    return price.toFixed(6)
  }

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1517] transition-colors duration-300">
      {/* Top Navigation */}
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

          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="search"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 dark:border-[#2c2022] focus:border-red-500 dark:focus:border-red-400 focus:ring-0 bg-white dark:bg-[#211a1c] text-gray-900 dark:text-white"
              />
            </div>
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
            <Button
              variant="outline"
              className="px-4 py-2 rounded-full font-semibold bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
            >
              Log in
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="hidden lg:block w-20 fixed left-0 h-full bg-white dark:bg-[#1a1517] border-r border-gray-200 dark:border-[#2c2022] z-30 transition-colors duration-300 top-16">
          <nav className="flex flex-col items-center py-4 space-y-4">
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
            >
              <Home className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
            >
              <Search className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
            >
              <Plus className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
            >
              <Bell className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
            >
              <User className="w-6 h-6" />
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-20">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Content - Image/Chart */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-[#211a1c] rounded-3xl border border-gray-200 dark:border-[#2c2022] overflow-hidden">
                  {showChart ? (
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Market cap</div>
                          <div className="flex items-center space-x-2">
                            <span className="text-3xl font-bold text-gray-900 dark:text-white">
                              ${pinData.marketCap}
                            </span>
                            <Badge className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200">
                              {pinData.marketCapChange}%
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowChart(false)}
                            className="text-gray-500 dark:text-gray-400"
                          >
                            Image
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="bg-gray-100 dark:bg-[#2c2022] text-gray-900 dark:text-white"
                          >
                            Chart
                          </Button>
                        </div>
                      </div>

                      {/* Simple Chart Visualization */}
                      <div className="h-64 relative">
                        <svg className="w-full h-full" viewBox="0 0 400 200">
                          <defs>
                            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d="M 0 150 Q 100 120 200 80 T 400 20" stroke="#10b981" strokeWidth="3" fill="none" />
                          <path d="M 0 150 Q 100 120 200 80 T 400 20 L 400 200 L 0 200 Z" fill="url(#chartGradient)" />
                        </svg>
                        <div className="absolute top-4 right-4 text-sm text-gray-500 dark:text-gray-400">
                          ${pinData.marketCap}
                        </div>
                      </div>

                      {/* Timeframe Buttons */}
                      <div className="flex justify-center space-x-2 mt-6">
                        {["1H", "1D", "W", "M", "All"].map((timeframe) => (
                          <Button
                            key={timeframe}
                            variant="ghost"
                            size="sm"
                            onClick={() => setActiveTimeframe(timeframe)}
                            className={`px-3 py-1 rounded-lg ${
                              activeTimeframe === timeframe
                                ? "bg-gray-100 dark:bg-[#2c2022] text-gray-900 dark:text-white"
                                : "text-gray-500 dark:text-gray-400"
                            }`}
                          >
                            {timeframe}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#2c2022]">
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage
                              src={generateAvatarUrl(pinData.userId) || "/placeholder.svg"}
                              alt={pinData.username}
                            />
                            <AvatarFallback className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
                              {pinData.username.charAt(1).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">{pinData.username}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{pinData.timeAgo}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Share className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="aspect-[4/3] relative">
                        <Image
                          src={pinData.image || "/placeholder.svg"}
                          alt={pinData.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="p-4">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{pinData.title}</h1>

                        <div className="flex space-x-2 mb-4">
                          <Button variant="ghost" size="sm" className="text-gray-500 dark:text-gray-400">
                            Image
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowChart(true)}
                            className="text-gray-500 dark:text-gray-400"
                          >
                            Chart
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Sidebar - Trading Interface */}
              <div className="space-y-6">
                {/* Market Stats */}
                <div className="bg-white dark:bg-[#211a1c] rounded-3xl p-6 border border-gray-200 dark:border-[#2c2022]">
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Market Cap</div>
                      <div className="flex items-center justify-center space-x-1">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="font-semibold text-green-500">{formatCurrency(pinData.marketCap)}</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">24H Volume</div>
                      <div className="flex items-center justify-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(pinData.volume24h)}
                        </span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Creator Earnings</div>
                      <div className="flex items-center justify-center space-x-1">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(pinData.creatorEarnings)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Buy/Sell Buttons */}
                  <div className="flex space-x-2 mb-6">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl py-3 font-semibold">
                      Buy
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 rounded-xl py-3 font-semibold border-gray-200 dark:border-[#2c2022] bg-transparent"
                    >
                      Sell
                    </Button>
                  </div>

                  <div className="text-right text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Balance {pinData.balance} ETH
                  </div>

                  {/* Amount Input */}
                  <div className="relative mb-4">
                    <Input
                      type="number"
                      placeholder="0.000111"
                      value={buyAmount}
                      onChange={(e) => setBuyAmount(e.target.value)}
                      className="w-full pr-20 py-3 rounded-xl border-gray-200 dark:border-[#2c2022] bg-gray-50 dark:bg-[#2c2022] text-lg font-mono"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">E</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">ETH</span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>

                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-4 gap-2 mb-6">
                    {["0.001 ETH", "0.01 ETH", "0.1 ETH", "Max"].map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        className="text-xs py-2 rounded-lg border-gray-200 dark:border-[#2c2022] bg-transparent"
                        onClick={() => setBuyAmount(amount.replace(" ETH", ""))}
                      >
                        {amount}
                      </Button>
                    ))}
                  </div>

                  {/* Comment Input */}
                  <Textarea
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full mb-4 rounded-xl border-gray-200 dark:border-[#2c2022] bg-gray-50 dark:bg-[#2c2022] resize-none"
                    rows={3}
                  />

                  {/* Buy Button */}
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-4 font-semibold text-lg">
                    Buy
                  </Button>
                </div>

                {/* Tabs Section */}
                <div className="bg-white dark:bg-[#211a1c] rounded-3xl border border-gray-200 dark:border-[#2c2022] overflow-hidden">
                  <Tabs defaultValue="comments" className="w-full">
                    <TabsList className="w-full grid grid-cols-4 bg-gray-50 dark:bg-[#2c2022] rounded-none border-b border-gray-200 dark:border-[#2c2022]">
                      <TabsTrigger value="comments" className="rounded-none">
                        Comments
                      </TabsTrigger>
                      <TabsTrigger value="holders" className="rounded-none">
                        Holders{" "}
                        <Badge variant="secondary" className="ml-1">
                          {pinData.holders}
                        </Badge>
                      </TabsTrigger>
                      <TabsTrigger value="activity" className="rounded-none">
                        Activity
                      </TabsTrigger>
                      <TabsTrigger value="details" className="rounded-none">
                        Details
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="comments" className="p-6">
                      <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                        No comments yet. Be the first to comment!
                      </div>
                    </TabsContent>

                    <TabsContent value="holders" className="p-6">
                      <div className="text-center text-gray-500 dark:text-gray-400 py-8">{pinData.holders} holders</div>
                    </TabsContent>

                    <TabsContent value="activity" className="p-6">
                      <div className="text-center text-gray-500 dark:text-gray-400 py-8">No recent activity</div>
                    </TabsContent>

                    <TabsContent value="details" className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">Created</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{pinData.created}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500 dark:text-gray-400">Contract address</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-mono text-gray-900 dark:text-white">
                            {pinData.contractAddress}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(pinData.contractAddress)}
                            className="p-1"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Chain</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{pinData.chain}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Pair</span>
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-4 h-4">
                            <AvatarImage src={generateAvatarUrl(pinData.userId) || "/placeholder.svg"} />
                          </Avatar>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{pinData.pair}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Media</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{pinData.mediaType}</span>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
