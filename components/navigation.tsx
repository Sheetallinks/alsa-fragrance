"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Menu, Search, ShoppingCart, User, X } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { motion, AnimatePresence } from "framer-motion"
import { searchProducts } from "@/lib/products-main"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const { toggleCart, getTotalItems } = useCart()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchProducts(searchQuery)
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsSearchOpen(false)
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery("")
    }
  }

  const mainNavItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Shop", href: "/shop" },
    { name: "Contact", href: "/contact" },
  ]

  const categoryNavItems = [
    { name: "For Her", href: "/women" },
    { name: "For Him", href: "/men" },
    { name: "Attars", href: "/attars" },
    { name: "Testers", href: "/testers" },
  ]

  const allNavItems = [...mainNavItems, ...categoryNavItems]

  return (
    <motion.header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-black/10"
          : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col">
          {/* Top row with logo and icons */}
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 group">
              <motion.div className="relative h-12 w-12" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Image src="/alsa-logo.png" alt="Alsa Fragrance" fill className="object-contain" priority />
              </motion.div>
            </Link>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2">
              <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
                <DialogTrigger asChild>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hidden sm:flex hover:bg-gold/10 hover:text-gold transition-colors"
                    >
                      <Search className="h-5 w-5" />
                    </Button>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-hidden">
                  <DialogHeader>
                    <DialogTitle className="font-serif">Search Products</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSearchSubmit} className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search for fragrances..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 text-lg"
                        autoFocus
                      />
                      {searchQuery && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                          onClick={() => setSearchQuery("")}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    {searchResults.length > 0 && (
                      <div className="max-h-96 overflow-y-auto space-y-4">
                        <p className="text-sm text-muted-foreground">
                          Found {searchResults.length} product{searchResults.length !== 1 ? "s" : ""}
                        </p>
                        <div className="grid gap-4">
                          {searchResults.slice(0, 6).map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center gap-4 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                              onClick={() => {
                                setIsSearchOpen(false)
                                router.push(`/product/${product.id}`)
                                setSearchQuery("")
                              }}
                            >
                              <img
                                src={product.image || "/premium-perfume-bottle-search-result.jpg"}
                                alt={product.name}
                                className="w-16 h-16 object-cover rounded-md"
                              />
                              <div className="flex-1">
                                <h3 className="font-medium font-serif">{product.name}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
                                <p className="text-sm font-bold text-gold">${product.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        {searchResults.length > 6 && (
                          <Button type="submit" className="w-full bg-transparent" variant="outline">
                            View All {searchResults.length} Results
                          </Button>
                        )}
                      </div>
                    )}

                    {searchQuery && searchResults.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">No products found for "{searchQuery}"</p>
                        <Button type="submit" className="mt-4 bg-transparent" variant="outline">
                          Search in Shop
                        </Button>
                      </div>
                    )}
                  </form>
                </DialogContent>
              </Dialog>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" className="hover:bg-gold/10 hover:text-gold transition-colors">
                  <User className="h-5 w-5" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hover:bg-gold/10 hover:text-gold transition-colors"
                  onClick={toggleCart}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <AnimatePresence>
                    {getTotalItems() > 0 && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-2 -right-2"
                      >
                        <Badge className="h-5 w-5 rounded-full p-0 text-xs bg-gold text-black font-bold">
                          {getTotalItems()}
                        </Badge>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>

              {/* Mobile Menu */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="ghost" size="icon" className="hover:bg-gold/10 hover:text-gold transition-colors">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </motion.div>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background border-l border-gold/20">
                  <nav className="flex flex-col space-y-4 mt-8">
                    <div className="mb-4">
                      <form onSubmit={handleSearchSubmit}>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </form>
                    </div>

                    {allNavItems.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          className={`text-lg transition-colors duration-200 block py-2 px-4 rounded-lg hover:bg-gold/10 tracking-wide ${
                            categoryNavItems.some((cat) => cat.name === item.name)
                              ? `font-script font-normal ${pathname === item.href ? "text-amber-500 bg-amber-500/5" : "text-amber-500 hover:text-amber-400"}`
                              : `font-semibold ${pathname === item.href ? "text-gold bg-gold/5" : "text-foreground hover:text-gold"}`
                          }`}
                          style={
                            !categoryNavItems.some((cat) => cat.name === item.name)
                              ? { fontFamily: "var(--font-playfair)" }
                              : {}
                          }
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      </motion.div>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="hidden lg:block pb-3">
            {/* Main navigation items */}
            <motion.nav
              className="flex items-center justify-center space-x-8 xl:space-x-12 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {mainNavItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`text-xl font-semibold transition-all duration-300 relative group py-2 px-4 xl:px-6 rounded-lg ${
                      pathname === item.href ? "text-gold bg-gold/5" : "text-foreground hover:text-gold hover:bg-gold/5"
                    }`}
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            {/* Category navigation items */}
            <motion.nav
              className="flex items-center justify-center space-x-6 xl:space-x-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {categoryNavItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`text-lg font-normal transition-all duration-300 relative group py-2 px-3 xl:px-4 rounded-lg ${
                      pathname === item.href
                        ? "text-amber-500 bg-amber-500/5"
                        : "text-amber-500 hover:text-amber-400 hover:bg-amber-500/5"
                    }`}
                    style={{ fontFamily: "var(--font-great-vibes)" }}
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
