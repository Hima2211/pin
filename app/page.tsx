"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Search,
  Home,
  Compass,
  MessageCircle,
  User,
  Bell,
  Plus,
  ArrowLeft,
  X,
  TrendingUp,
  Clock,
  Sun,
  Moon,
  Star,
  Grid3X3,
  List,
  Users,
  TrendingDown,
  Activity,
  ChevronRight,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const pins = [
  {
    id: 1,
    image: "/placeholder.svg?height=300&width=236",
    title: "Daily Goal & Streak Widgets 🏆",
    username: "@designstudio",
    userId: "designstudio",
    price: 127.94,
    priceChange: 8.2,
    volume: 0.97,
    holders: 2,
    timeAgo: "2m",
    isNew: false,
  },
  {
    id: 2,
    image: "/placeholder.svg?height=400&width=236",
    title: "Cute Robot Character Design",
    username: "@illustrationco",
    userId: "illustrationco",
    price: 240.59,
    priceChange: 15.3,
    volume: 0.57,
    holders: 2,
    timeAgo: "2m",
    isNew: true,
  },
  {
    id: 3,
    image: "/placeholder.svg?height=350&width=236",
    title: "Clean File Upload Interface",
    username: "@uidesigner",
    userId: "uidesigner",
    price: 89.32,
    priceChange: -2.1,
    volume: 0.77,
    holders: 3,
    timeAgo: "4m",
    isNew: false,
  },
  {
    id: 4,
    image: "/placeholder.svg?height=450&width=236",
    title: "Talks - Podcast Landing Page",
    username: "@webagency",
    userId: "webagency",
    price: 156.78,
    priceChange: 12.5,
    volume: 1.23,
    holders: 1,
    timeAgo: "8m",
    isNew: false,
  },
  {
    id: 5,
    image: "/placeholder.svg?height=280&width=236",
    title: "门头可爱玩具店",
    username: "@gamestudio",
    userId: "gamestudio",
    price: 67.45,
    priceChange: -5.2,
    volume: 0.34,
    holders: 4,
    timeAgo: "12m",
    isNew: false,
  },
  {
    id: 6,
    image: "/placeholder.svg?height=380&width=236",
    title: "Prompt Blueprint Design System",
    username: "@designsystem",
    userId: "designsystem",
    price: 203.91,
    priceChange: 18.7,
    volume: 2.15,
    holders: 3,
    timeAgo: "15m",
    isNew: true,
  },
  {
    id: 7,
    image: "/placeholder.svg?height=320&width=236",
    title: "Тренд с Яблочком",
    username: "@characterdesign",
    userId: "characterdesign",
    price: 45.23,
    priceChange: 3.8,
    volume: 0.89,
    holders: 2,
    timeAgo: "18m",
    isNew: false,
  },
  {
    id: 8,
    image: "/placeholder.svg?height=400&width=236",
    title: "Dungeon RPG Game Interface",
    username: "@gameui",
    userId: "gameui",
    price: 312.67,
    priceChange: 25.4,
    volume: 1.67,
    holders: 5,
    timeAgo: "22m",
    isNew: false,
  },
  {
    id: 9,
    image: "/placeholder.svg?height=500&width=236",
    title: "Minimalist Black Hoodie",
    username: "@fashionbrand",
    userId: "fashionbrand",
    price: 78.91,
    priceChange: -1.3,
    volume: 0.45,
    holders: 2,
    timeAgo: "25m",
    isNew: false,
  },
  {
    id: 10,
    image: "/placeholder.svg?height=360&width=236",
    title: "Mountain Landscape Photography",
    username: "@naturephotographer",
    userId: "naturephotographer",
    price: 189.34,
    priceChange: 9.6,
    volume: 1.34,
    holders: 3,
    timeAgo: "30m",
    isNew: false,
  },
  {
    id: 11,
    image: "/placeholder.svg?height=420&width=236",
    title: "Modern Kitchen Design Ideas",
    username: "@interiordesigner",
    userId: "interiordesigner",
    price: 134.56,
    priceChange: 6.7,
    volume: 0.78,
    holders: 4,
    timeAgo: "35m",
    isNew: false,
  },
  {
    id: 12,
    image: "/placeholder.svg?height=300&width=236",
    title: "Vintage Camera Collection",
    username: "@photographygear",
    userId: "photographygear",
    price: 267.89,
    priceChange: 14.2,
    volume: 1.89,
    holders: 6,
    timeAgo: "40m",
    isNew: true,
  },
]

const trendingSearches = [
  "Christmas decorations",
  "Winter outfits",
  "Holiday recipes",
  "New Year party ideas",
  "Cozy home ideas",
]

// Function to generate Dicebear avatar URL
const generateAvatarUrl = (userId: string) => {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}&size=32&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`
}

// Loading Progress Component
const LoadingProgress = ({ progress }: { progress: number }) => (
  <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#1e1517]/95 backdrop-blur-sm border-b border-gray-200 dark:border-[#2c2022]">
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex items-center justify-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-red-600 dark:bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">P</span>
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Loading your feed...</span>
        </div>
        <div className="flex-1 max-w-xs">
          <Progress value={progress} className="h-2 bg-gray-200 dark:bg-[#2c2022]" />
        </div>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[3rem] text-right">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  </div>
)

// Skeleton Card Component
const SkeletonCard = ({ isListView }: { isListView: boolean }) => {
  if (isListView) {
    return (
      <div className="bg-white dark:bg-[#211a1c] rounded-2xl p-4 border border-gray-100 dark:border-[#2c2022] pinterest-card-hover h-full">
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 bg-gray-200 dark:bg-[#2c2022] rounded-xl animate-pulse flex-shrink-0"></div>
          <div className="flex-1 space-y-3">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-[#2c2022] rounded animate-pulse"></div>
              <div className="h-3 bg-gray-200 dark:bg-[#2c2022] rounded w-1/2 animate-pulse"></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-200 dark:bg-[#2c2022] rounded w-16 animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-[#2c2022] rounded w-12 animate-pulse"></div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-3 bg-gray-200 dark:bg-[#2c2022] rounded w-12 animate-pulse"></div>
                <div className="h-3 bg-gray-200 dark:bg-[#2c2022] rounded w-8 animate-pulse"></div>
                <div className="h-3 bg-gray-200 dark:bg-[#2c2022] rounded w-6 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group cursor-pointer">
      <div className="bg-white dark:bg-[#211a1c] rounded-3xl p-4 border border-gray-100 dark:border-[#2c2022] h-80 w-full flex flex-col pinterest-card-hover">
        <div className="relative rounded-2xl overflow-hidden bg-gray-200 dark:bg-[#2c2022] flex-1 mb-4 animate-pulse">
          <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-[#2c2022] dark:via-[#332629] dark:to-[#2c2022]"></div>
        </div>
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 dark:bg-[#2c2022] rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 dark:bg-[#2c2022] rounded w-3/4 animate-pulse"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gray-200 dark:bg-[#2c2022] rounded-full animate-pulse"></div>
              <div className="h-3 bg-gray-200 dark:bg-[#2c2022] rounded w-20 animate-pulse"></div>
            </div>
            <div className="h-6 bg-gray-200 dark:bg-[#2c2022] rounded w-12 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// List View Item Component
const ListViewItem = ({ pin }: { pin: (typeof pins)[0] }) => (
  <Link href={`/pin/${pin.id}`} className="block">
    <div className="bg-white dark:bg-[#211a1c] rounded-2xl p-4 border border-gray-100 dark:border-[#2c2022] transition-all duration-300 hover:scale-[1.01] pinterest-card-hover h-full">
      <div className="flex items-start space-x-3">
        {/* Rounded Square Avatar */}
        <div className="w-12 h-12 flex-shrink-0">
          <Image
            src={generateAvatarUrl(pin.userId) || "/placeholder.svg"}
            alt={pin.username}
            width={48}
            height={48}
            className="w-full h-full object-cover rounded-xl bg-blue-100 dark:bg-blue-900/50"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-gray-900 dark:text-white truncate">{pin.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{pin.username}</p>
            </div>
            <div className="flex items-center space-x-1 ml-2">
              {pin.isNew && (
                <Badge className="bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 text-xs px-1.5 py-0.5">
                  NEW
                </Badge>
              )}
              <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">{pin.timeAgo}</span>
            </div>
          </div>

          {/* Price and Stats */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">V</span>
                <span className={`text-sm font-semibold ${pin.priceChange >= 0 ? "text-green-500" : "text-red-500"}`}>
                  ${pin.price.toFixed(0)}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">MC</span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                  ${(pin.price * 0.1).toFixed(0)}K
                </span>
              </div>
            </div>

            {/* Percentage indicators */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <TrendingUp className={`w-3 h-3 ${pin.priceChange >= 0 ? "text-green-500" : "text-red-500"}`} />
                <span className={`text-xs font-medium ${pin.priceChange >= 0 ? "text-green-500" : "text-red-500"}`}>
                  {pin.priceChange >= 0 ? "+" : ""}
                  {pin.priceChange.toFixed(0)}%
                </span>
              </div>

              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">${pin.volume.toFixed(2)}</span>
              </div>

              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{pin.holders}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Link>
)

// Category Stats Component
const CategoryStats = ({ stats, isCompact = false }: { stats: any; isCompact?: boolean }) => {
  if (isCompact) {
    return (
      <div className="flex items-center space-x-1 ml-2">
        <Badge
          variant="secondary"
          className="text-xs px-1.5 py-0.5 bg-gray-100 dark:bg-[#2c2022] text-gray-600 dark:text-gray-400"
        >
          {stats.count}
        </Badge>
        {stats.trending !== 0 && (
          <div className="flex items-center">
            {stats.trending > 0 ? (
              <TrendingUp className="w-3 h-3 text-green-500" />
            ) : (
              <TrendingDown className="w-3 h-3 text-red-500" />
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="mt-2 space-y-1">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-gray-500 dark:text-gray-400">Items:</span>
          <Badge variant="secondary" className="text-xs px-2 py-0.5">
            {stats.count.toLocaleString()}
          </Badge>
        </div>
        <div className="flex items-center space-x-1">
          <Activity className="w-3 h-3 text-gray-400" />
          <span className="text-gray-500 dark:text-gray-400">{stats.popularity}%</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-gray-500 dark:text-gray-400">24h:</span>
          <div className="flex items-center space-x-1">
            {stats.trending > 0 ? (
              <>
                <TrendingUp className="w-3 h-3 text-green-500" />
                <span className="text-green-500 font-medium">+{stats.trending}%</span>
              </>
            ) : stats.trending < 0 ? (
              <>
                <TrendingDown className="w-3 h-3 text-red-500" />
                <span className="text-red-500 font-medium">{stats.trending}%</span>
              </>
            ) : (
              <span className="text-gray-400">0%</span>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3 text-gray-400" />
          <span className="text-gray-500 dark:text-gray-400">{stats.lastUpdated}</span>
        </div>
      </div>

      {/* Popularity bar */}
      <div className="w-full bg-gray-200 dark:bg-[#2c2022] rounded-full h-1.5">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${stats.popularity}%` }}
        />
      </div>
    </div>
  )
}

// Category Filter Bar Component
const CategoryFilterBar = ({
  viewMode,
  setViewMode,
}: {
  viewMode: "grid" | "list"
  setViewMode: (mode: "grid" | "list") => void
}) => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [showAllFilters, setShowAllFilters] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  // All categories with usage stats
  const allCategoriesData = [
    {
      id: "featured",
      label: "Featured",
      icon: Star,
      style: "bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200",
      stats: {
        count: 1847,
        popularity: 94,
        trending: 12.8,
        lastUpdated: "1m ago",
      },
    },
    {
      id: "trending",
      label: "Trending",
      icon: TrendingUp,
      style: "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200",
      stats: {
        count: 2847,
        popularity: 92,
        trending: 15.3,
        lastUpdated: "2m ago",
      },
    },
    {
      id: "music",
      label: "Music",
      style: "bg-pink-100 dark:bg-pink-900/40 text-pink-800 dark:text-pink-200",
      stats: {
        count: 1523,
        popularity: 78,
        trending: 8.7,
        lastUpdated: "3m ago",
      },
    },
    {
      id: "videos",
      label: "Videos",
      style: "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200",
      stats: {
        count: 3291,
        popularity: 85,
        trending: 22.1,
        lastUpdated: "1m ago",
      },
    },
    {
      id: "sports",
      label: "Sports",
      style: "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200",
      stats: {
        count: 956,
        popularity: 67,
        trending: 5.4,
        lastUpdated: "4m ago",
      },
    },
    {
      id: "designers",
      label: "Designers",
      style: "bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-200",
      stats: {
        count: 1234,
        popularity: 81,
        trending: 9.6,
        lastUpdated: "2m ago",
      },
    },
    {
      id: "all",
      label: "All",
      style: "bg-gray-100 dark:bg-[#2c2022] text-gray-700 dark:text-gray-300",
      stats: {
        count: 12847,
        popularity: 100,
        trending: 11.2,
        lastUpdated: "now",
      },
    },
  ]

  // Split categories: first 4 for main view, rest for dropdown
  const mainCategories = allCategoriesData.slice(0, 4)
  const additionalCategories = allCategoriesData.slice(4)

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  useEffect(() => {
    checkScrollButtons()
    const handleResize = () => checkScrollButtons()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        {/* Desktop: Centered 4 main categories with dropdown */}
        <div className="hidden md:block flex-1">
          <div className="flex items-center justify-center">
            <div className="bg-gray-50 dark:bg-[#1e1517] rounded-2xl px-6 py-4">
              <div className="flex items-center gap-4">
                {/* Main 4 categories */}
                {mainCategories.map((button) => {
                  const IconComponent = button.icon
                  const isSelected = selectedFilters.includes(button.id)

                  return (
                    <div key={button.id} className="relative group">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFilter(button.id)}
                        className={`${button.style} hover:opacity-80 transition-all duration-200 ${
                          isSelected ? "ring-2 ring-red-500 dark:ring-red-400" : ""
                        } px-6 py-3 rounded-full whitespace-nowrap flex items-center text-sm font-medium`}
                      >
                        {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                        <span>{button.label}</span>
                        <CategoryStats stats={button.stats} isCompact={true} />
                      </Button>

                      {/* Tooltip with detailed stats */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                        <div className="bg-white dark:bg-[#211a1c] rounded-lg border border-gray-200 dark:border-[#2c2022] shadow-lg p-3 min-w-[200px]">
                          <div className="text-sm font-semibold text-gray-900 dark:text-white mb-2">{button.label}</div>
                          <CategoryStats stats={button.stats} />
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* More dropdown */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAllFilters(!showAllFilters)}
                    className="bg-gray-100 dark:bg-[#2c2022] text-gray-700 dark:text-gray-300 hover:opacity-80 transition-all duration-200 px-6 py-3 rounded-full whitespace-nowrap font-medium"
                  >
                    <span className="text-sm">More</span>
                    <ChevronRight
                      className={`w-4 h-4 ml-2 transition-transform duration-200 ${showAllFilters ? "rotate-90" : ""}`}
                    />
                  </Button>

                  {/* Dropdown */}
                  {showAllFilters && (
                    <div className="absolute top-full left-0 mt-2 bg-white dark:bg-[#211a1c] rounded-2xl border border-gray-200 dark:border-[#2c2022] shadow-lg z-10 p-4 min-w-[400px] max-h-[400px] overflow-y-auto">
                      <div className="space-y-3">
                        {additionalCategories.map((button) => {
                          const IconComponent = button.icon
                          const isSelected = selectedFilters.includes(button.id)

                          return (
                            <div key={button.id} className="group">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleFilter(button.id)}
                                className={`${button.style} hover:opacity-80 transition-all duration-200 ${
                                  isSelected ? "ring-2 ring-red-500 dark:ring-red-400" : ""
                                } px-4 py-3 rounded-full w-full justify-start text-sm font-medium`}
                              >
                                {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                                <span className="flex-1 text-left">{button.label}</span>
                                <CategoryStats stats={button.stats} isCompact={true} />
                              </Button>

                              {/* Detailed stats below each category in dropdown */}
                              <div className="ml-4 mt-1 opacity-60 group-hover:opacity-100 transition-opacity duration-200">
                                <CategoryStats stats={button.stats} />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal scrolling with all categories */}
        <div className="md:hidden flex-1">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 px-4 py-2" style={{ width: "max-content" }}>
              {allCategoriesData.map((button) => {
                const IconComponent = button.icon
                const isSelected = selectedFilters.includes(button.id)

                return (
                  <Button
                    key={button.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFilter(button.id)}
                    className={`${button.style} hover:opacity-80 transition-all duration-200 ${
                      isSelected ? "ring-2 ring-red-500 dark:ring-red-400" : ""
                    } px-4 py-2 rounded-full whitespace-nowrap flex-shrink-0 flex items-center`}
                  >
                    {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
                    <span className="font-medium text-sm">{button.label}</span>
                    <CategoryStats stats={button.stats} isCompact={true} />
                  </Button>
                )
              })}
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-gray-100 dark:bg-[#2c2022] rounded-xl p-1 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-all duration-200 ${
              viewMode === "grid"
                ? "bg-white dark:bg-[#1a1517] shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all duration-200 ${
              viewMode === "list"
                ? "bg-white dark:bg-[#1a1517] shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showAllFilters && <div className="fixed inset-0 z-5" onClick={() => setShowAllFilters(false)} />}
    </div>
  )
}

export default function PinterestClone() {
  const [showMobileSearch, setShowMobileSearch] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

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

  // Simulate loading with progress
  useEffect(() => {
    const totalDuration = 3000
    const intervalDuration = 50
    const increment = (100 / totalDuration) * intervalDuration

    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        const newProgress = prev + increment
        if (newProgress >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => {
            setIsLoading(false)
          }, 200)
          return 100
        }
        return newProgress
      })
    }, intervalDuration)

    return () => clearInterval(progressInterval)
  }, [])

  // Load search history
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedSearches = localStorage.getItem("pinterest-search-history")
      if (savedSearches) {
        try {
          const parsedSearches = JSON.parse(savedSearches)
          setRecentSearches(parsedSearches)
        } catch (error) {
          console.error("Error parsing search history:", error)
          setRecentSearches([])
        }
      }
    }
  }, [])

  const saveSearch = (query: string) => {
    if (!query.trim()) return

    const trimmedQuery = query.trim()
    const updatedSearches = [
      trimmedQuery,
      ...recentSearches.filter((search) => search.toLowerCase() !== trimmedQuery.toLowerCase()),
    ].slice(0, 10)

    setRecentSearches(updatedSearches)
    if (typeof window !== "undefined") {
      localStorage.setItem("pinterest-search-history", JSON.stringify(updatedSearches))
    }
  }

  const removeSearch = (searchToRemove: string) => {
    const updatedSearches = recentSearches.filter((search) => search !== searchToRemove)
    setRecentSearches(updatedSearches)
    if (typeof window !== "undefined") {
      localStorage.setItem("pinterest-search-history", JSON.stringify(updatedSearches))
    }
  }

  const clearAllSearches = () => {
    setRecentSearches([])
    if (typeof window !== "undefined") {
      localStorage.removeItem("pinterest-search-history")
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      saveSearch(searchQuery)
      setSearchQuery("")
      setShowMobileSearch(false)
    }
  }

  const handleSearchClick = (query: string) => {
    saveSearch(query)
    setShowMobileSearch(false)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1517] transition-colors duration-300 pinterest-gradient">
      {/* Loading Progress Indicator */}
      {isLoading && <LoadingProgress progress={loadingProgress} />}

      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-40 bg-white dark:bg-[#1a1517] border-b border-gray-200 dark:border-[#2c2022] transition-colors duration-300 ${isLoading ? "mt-16" : ""}`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 dark:bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:block">Pinterest</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" className="px-4 py-2 rounded-full font-semibold text-gray-700 dark:text-gray-300">
                Explore
              </Button>
              <Button variant="ghost" className="px-4 py-2 rounded-full font-semibold text-gray-700 dark:text-gray-300">
                Shop
              </Button>
            </nav>
          </div>

          <div className="flex-1 max-w-2xl mx-4">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="search"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-gray-200 dark:border-[#2c2022] focus:border-red-500 dark:focus:border-red-400 focus:ring-0 bg-white dark:bg-[#211a1c] text-gray-900 dark:text-white"
                  disabled={isLoading}
                />
              </div>
            </form>
          </div>

          <div className="flex items-center space-x-2">
            {/* Remove this entire block:
            \`\`\`jsx
            <div className="hidden lg:flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400" disabled={isLoading}>
                About
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400" disabled={isLoading}>
                Businesses
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400" disabled={isLoading}>
                Create
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400" disabled={isLoading}>
                News
              </Button>
            </div>
            \`\`\` */}

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full p-0 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2c2022]"
              disabled={isLoading}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            {/* Notification Icon with Badge */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="w-10 h-10 rounded-full p-0 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2c2022]"
                disabled={isLoading}
              >
                <Bell className="w-5 h-5" />
              </Button>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">3</span>
              </div>
            </div>

            {/* Create a Coin Button */}
            <Button
              className="px-4 py-2 rounded-full font-semibold bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white"
              disabled={isLoading}
            >
              Create a coin
            </Button>

            <Button
              variant="outline"
              className="px-4 py-2 rounded-full font-semibold bg-transparent border-gray-200 dark:border-[#2c2022] text-gray-700 dark:text-gray-300"
              disabled={isLoading}
            >
              Sign up
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside
          className={`hidden lg:block w-20 fixed left-0 h-full bg-white dark:bg-[#1a1517] border-r border-gray-200 dark:border-[#2c2022] z-30 transition-colors duration-300`}
          style={{ top: isLoading ? "80px" : "64px" }}
        >
          <nav className="flex flex-col items-center py-4 space-y-4">
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full bg-black dark:bg-red-500 text-white hover:bg-gray-800 dark:hover:bg-red-600"
              disabled={isLoading}
            >
              <Home className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
              disabled={isLoading}
            >
              <Compass className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
              disabled={isLoading}
            >
              <User className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
              disabled={isLoading}
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-12 h-12 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c2022] text-gray-600 dark:text-gray-400"
              disabled={isLoading}
            >
              <Bell className="w-6 h-6" />
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-20 pb-16 lg:pb-0">
          <div className="max-w-7xl mx-auto px-4 py-6">
            {/* Category Filter Bar with View Toggle */}
            {!isLoading && <CategoryFilterBar viewMode={viewMode} setViewMode={setViewMode} />}

            {/* Content Layout */}
            {viewMode === "grid" ? (
              /* Grid Layout */
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {isLoading
                  ? Array.from({ length: 12 }).map((_, index) => (
                      <SkeletonCard key={`skeleton-${index}`} isListView={false} />
                    ))
                  : pins.map((pin) => (
                      <Link key={pin.id} href={`/pin/${pin.id}`} className="group cursor-pointer">
                        <div className="bg-white dark:bg-[#211a1c] rounded-3xl p-4 border border-gray-100 dark:border-[#2c2022] transition-all duration-300 hover:scale-[1.02] h-80 w-full flex flex-col pinterest-card-hover">
                          <div className="relative rounded-2xl overflow-hidden bg-gray-50 dark:bg-[#2c2022] flex-1 mb-4">
                            <Image
                              src={pin.image || "/placeholder.svg"}
                              alt={pin.title}
                              width={236}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-3">
                            <h3 className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-2">
                              {pin.title}
                            </h3>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Avatar className="w-6 h-6">
                                  <AvatarImage
                                    src={generateAvatarUrl(pin.userId) || "/placeholder.svg"}
                                    alt={pin.username}
                                  />
                                  <AvatarFallback className="text-xs bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
                                    {pin.username.charAt(1).toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs text-gray-500 dark:text-gray-400">{pin.username}</span>
                              </div>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white rounded-lg px-3 py-1 text-xs font-semibold"
                              >
                                BUY
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
              </div>
            ) : (
              /* List Layout */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {isLoading
                  ? Array.from({ length: 12 }).map((_, index) => (
                      <SkeletonCard key={`skeleton-${index}`} isListView={true} />
                    ))
                  : pins.map((pin) => <ListViewItem key={pin.id} pin={pin} />)}
              </div>
            )}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1a1517] border-t border-gray-200 dark:border-[#2c2022] z-40 transition-colors duration-300">
          <div className="flex items-center justify-around py-2">
            <Button
              variant="ghost"
              size="sm"
              className="flex flex-col items-center p-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              disabled={isLoading}
            >
              <Home className="w-6 h-6 mb-1" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="flex flex-col items-center p-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              onClick={() => setShowMobileSearch(true)}
              disabled={isLoading}
            >
              <Search className="w-6 h-6 mb-1" />
            </Button>
            <Link href="/create">
              <Button
                variant="ghost"
                size="sm"
                className="flex flex-col items-center p-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                disabled={isLoading}
              >
                <div className="w-8 h-8 bg-gray-200 dark:bg-[#2c2022] rounded-full flex items-center justify-center mb-1">
                  <Plus className="w-5 h-5" />
                </div>
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="flex flex-col items-center p-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              disabled={isLoading}
            >
              <MessageCircle className="w-6 h-6 mb-1" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="flex flex-col items-center p-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              disabled={isLoading}
            >
              <div className="w-8 h-8 bg-gray-300 dark:bg-[#332629] rounded-full flex items-center justify-center mb-1">
                <User className="w-5 h-5" />
              </div>
            </Button>
          </div>
        </nav>

        {/* Mobile Search Overlay */}
        {showMobileSearch && !isLoading && (
          <div className="lg:hidden fixed inset-0 bg-white dark:bg-[#1a1517] z-50 flex flex-col transition-colors duration-300">
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-[#2c2022]">
              <Button
                variant="ghost"
                size="sm"
                className="mr-3 p-2 text-gray-600 dark:text-gray-400"
                onClick={() => setShowMobileSearch(false)}
              >
                <ArrowLeft className="w-6 h-6" />
              </Button>
              <div className="flex-1 relative">
                <form onSubmit={handleSearch}>
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="search"
                    placeholder="Search for ideas"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 rounded-full border-2 border-gray-200 dark:border-[#2c2022] focus:border-red-500 dark:focus:border-red-400 focus:ring-0 bg-white dark:bg-[#211a1c] text-gray-900 dark:text-white"
                    autoFocus
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400"
                    onClick={() => setSearchQuery("")}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-500 dark:text-gray-400 text-sm"
                    onClick={clearAllSearches}
                  >
                    Clear all
                  </Button>
                </div>
                <div className="space-y-3">
                  {recentSearches.length > 0 ? (
                    recentSearches.map((search, index) => (
                      <div key={index} className="flex items-center justify-between py-2">
                        <div
                          className="flex items-center space-x-3 flex-1 cursor-pointer"
                          onClick={() => handleSearchClick(search)}
                        >
                          <Clock className="w-5 h-5 text-gray-400" />
                          <span className="text-gray-700 dark:text-gray-300">{search}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeSearch(search)
                          }}
                        >
                          <X className="w-4 h-4 text-gray-400" />
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <Search className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
                      <p>No recent searches</p>
                      <p className="text-sm">Your search history will appear here</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Trending</h3>
                </div>
                <div className="space-y-3">
                  {trendingSearches.map((search, index) => (
                    <div
                      key={index}
                      className="flex items-center py-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#211a1c] rounded-lg px-2 -mx-2"
                      onClick={() => handleSearchClick(search)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{search}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular on Pinterest</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      name: "Home decor",
                      color: "bg-blue-100 dark:bg-blue-900/40",
                      textColor: "text-blue-800 dark:text-blue-200",
                    },
                    {
                      name: "Fashion",
                      color: "bg-pink-100 dark:bg-pink-900/40",
                      textColor: "text-pink-800 dark:text-pink-200",
                    },
                    {
                      name: "Food & drink",
                      color: "bg-green-100 dark:bg-green-900/40",
                      textColor: "text-green-800 dark:text-green-200",
                    },
                    {
                      name: "Travel",
                      color: "bg-purple-100 dark:bg-purple-900/40",
                      textColor: "text-purple-800 dark:text-purple-200",
                    },
                    {
                      name: "Wedding",
                      color: "bg-rose-100 dark:bg-rose-900/40",
                      textColor: "text-rose-800 dark:text-rose-200",
                    },
                    {
                      name: "DIY & crafts",
                      color: "bg-orange-100 dark:bg-orange-900/40",
                      textColor: "text-orange-800 dark:text-orange-200",
                    },
                  ].map((category, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className={`${category.color} ${category.textColor} rounded-2xl py-6 font-medium hover:opacity-80`}
                      onClick={() => handleSearchClick(category.name)}
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
