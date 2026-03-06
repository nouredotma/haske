"use client"

import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

type NavItem = NavLink | NavDropdown

interface NavLink {
  name: string
  href: string
  type?: never
}

interface NavDropdown {
  name: string
  type: "dropdown"
  description?: string
  items: Array<{ name: string; href: string }>
}



export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const shouldShowScrolledHeader = false

  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(shouldShowScrolledHeader)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100 || shouldShowScrolledHeader) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  })

  useEffect(() => {
    if (shouldShowScrolledHeader) {
      setVisible(true)
    }
  }, [shouldShowScrolledHeader])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false)
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setHoveredDropdown(null)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const destination = document.querySelector(href)
      if (destination) {
        destination.scrollIntoView({ behavior: "smooth" })
      }
      setMobileMenuOpen(false)
    }
  }

  const navItems: NavItem[] = [
    {
      name: "Products",
      type: "dropdown",
      description: "Advanced tools and frameworks built to accelerate your workflow.",
      items: [
        { name: "Features", href: "#" },
        { name: "Solutions", href: "#" },
        { name: "Templates", href: "#" },
        { name: "Integrations", href: "#" },
      ],
    },
    { name: "Pricing", href: "#pricing" },
    {
      name: "Company",
      type: "dropdown",
      description: "Empowering developers through design and performance.",
      items: [
        { name: "About", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Contact", href: "#" },
      ],
    },
  ]

  return (
    <motion.header ref={headerRef} className="fixed bottom-4 left-0 right-0 z-9999 w-full px-4">
      <motion.div
        animate={{
          backdropFilter: "blur(20px)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04)",
          backgroundColor: "rgba(255, 255, 255, 0.4)",
        }}
        className="relative z-60 mx-auto hidden w-full max-w-2xl flex-row items-center justify-between gap-4 px-3 py-2 lg:flex rounded-full border border-white/40"
      >
        <Link href="/" className="relative z-20 flex items-center p-1">
          <span style={{ fontFamily: "'Byte Sharp', sans-serif" }} className="text-2xl tracking-wide leading-none transition-colors text-black">haske</span>
        </Link>

        <div
          onMouseLeave={() => {
            setHovered(null)
            setHoveredDropdown(null)
          }}
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center space-x-1"
        >
          {navItems.map((item, idx) => (
            <div
              key={`nav-item-${idx}`}
              className="relative"
              onMouseEnter={() => {
                setHovered(idx)
                setHoveredDropdown(item.type === "dropdown" ? item.name : null)
              }}
            >
              {item.type === "dropdown" ? (
                <div
                  className="relative group px-1"
                >
                  <button
                    className={`relative px-5 py-2.5 rounded-full transition-colors duration-300 cursor-pointer flex items-center gap-1.5 text-sm font-medium ${hovered === idx ? "text-white" : "text-black"}`}
                  >
                    {hovered === idx && (
                      <motion.div
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 h-full w-full rounded-full bg-primary"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-20 flex items-center gap-1">
                      {item.name}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${hoveredDropdown === item.name ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  <AnimatePresence>
                    {hoveredDropdown === item.name && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 pb-3">
                        {/* Invisible bridge to prevent pointer-events from dropping */}
                        <div className="absolute bottom-0 left-0 right-0 h-4 translate-y-full" />
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="w-[420px] bg-white rounded-lg shadow-[0_15px_50px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden z-50 flex flex-row"
                        >
                          {/* Info Column (Left) */}
                          <div className="w-[185px] bg-white p-4 flex flex-col justify-between border-r border-gray-100">
                            <div>
                              <h4 className="text-sm font-bold text-black mb-1.5">{item.name}</h4>
                              <p className="text-[11px] text-gray-500">
                                {item.description}
                              </p>
                            </div>
                            <div className="mt-6">
                              <Button className="w-full text-[10px] h-8 bg-primary text-white cursor-pointer rounded-full font-bold shadow-[0_8px_16px_-4px_rgba(255,69,0,0.4)] active:translate-y-0.5">
                                Book a Call Today
                              </Button>
                            </div>
                          </div>

                          {/* Links Column (Right) */}
                          <div className="flex-1 p-3 bg-white flex flex-col justify-start">
                            <div className="grid grid-cols-1 gap-0.5">
                              {item.items?.map((subitem, subidx) => (
                                <Link
                                  key={subidx}
                                  href={subitem.href}
                                  onClick={(e) => handleScroll(e, subitem.href)}
                                  className="group/item flex items-center justify-between px-5 py-3 rounded-md hover:bg-gray-50 transition-all"
                                >
                                  <span className="text-gray-800 group-hover/item:text-primary text-[13px] font-medium">
                                    {subitem.name}
                                  </span>
                                  <svg 
                                    className="w-4 h-4 text-gray-400 group-hover/item:text-primary transform -translate-x-1 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100 transition-all duration-200"
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  className={`relative px-5 py-2.5 rounded-full transition-colors duration-300 cursor-pointer text-sm font-medium flex items-center ${
                    hovered === idx ? "text-white" : "text-black"
                  } ${pathname && pathname === item.href ? "text-primary" : ""}`}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                >
                  {hovered === idx && (
                    <motion.div
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 h-full w-full rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-20">{item.name}</span>
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="hidden md:flex items-center justify-end relative z-30">
          <Link href="https://haskeapp.vercel.app">
            <Button
              className="bg-primary text-white hover:bg-primary/90 rounded-full h-10 px-6 text-xs font-semibold"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        animate={{
          backdropFilter: "blur(20px)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
          width: "90%",
          backgroundColor: "rgba(255, 255, 255, 0.4)",
        }}
        className="relative z-50 mx-auto flex w-full flex-col items-center justify-between px-4 py-3 lg:hidden rounded-3xl border border-white/40"
      >
        <div className="flex w-full flex-row items-center justify-between">
          <Link href="/" className={`flex items-center relative transition-all duration-300 ${mobileMenuOpen ? "z-[70]" : "z-20"}`}>
            <span style={{ fontFamily: "'Byte Sharp', sans-serif" }} className={`text-xl tracking-wide leading-none transition-colors ${mobileMenuOpen ? "text-white" : "text-black"}`}>haske</span>
          </Link>

          <button
            className={`p-2 rounded-full cursor-pointer transition-all duration-300 relative ${mobileMenuOpen ? "text-white z-[70]" : "text-black z-20"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
              />

              <motion.div
                ref={menuRef}
                className="absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-lg bg-white px-4 py-8 shadow-[0_0_24px_rgba(34,42,53,0.06),0_1px_1px_rgba(0,0,0,0.05),0_0_0_1px_rgba(34,42,53,0.04),0_0_4px_rgba(34,42,53,0.08),0_16px_68px_rgba(47,48,55,0.05),0_1px_0_rgba(255,255,255,0.1)_inset]"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="w-full space-y-2">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                      className="w-full"
                    >
                      {item.type === "dropdown" ? (
                        <div className="w-full">
                          <button
                            onClick={() => setHoveredDropdown(hoveredDropdown === item.name ? null : item.name)}
                            className="w-full flex items-center justify-between py-3 px-4 rounded-lg font-medium text-base text-gray-800 hover:bg-gray-50 transition-all"
                          >
                            <span>{item.name}</span>
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${hoveredDropdown === item.name ? "rotate-180" : ""}`}
                            />
                          </button>
                          <AnimatePresence>
                            {hoveredDropdown === item.name && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                {item.items?.map((subitem, subidx) => (
                                  <Link
                                    key={subidx}
                                    href={subitem.href}
                                    className="block py-2 px-8 text-gray-700 hover:text-primary text-sm"
                                    onClick={(e) => handleScroll(e, subitem.href)}
                                  >
                                    {subitem.name}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className={`flex items-center py-3 px-4 rounded-lg font-medium text-base transition-all cursor-pointer ${
                            pathname && pathname === item.href
                              ? "bg-gray-100 text-primary"
                              : "text-gray-800 hover:bg-gray-50"
                          }`}
                          onClick={(e) => handleScroll(e, item.href)}
                        >
                          <span>{item.name}</span>
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="w-full pt-6 border-t border-gray-100 flex justify-center gap-3">
                  <Link href="https://haskeapp.vercel.app">
                    <Button className="h-11 w-[140px] bg-black text-white border border-black cursor-pointer rounded-full font-semibold text-xs transition-colors hover:bg-black/90">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="https://haskeapp.vercel.app">
                    <Button className="h-11 w-[140px] bg-primary hover:bg-primary/90 text-white cursor-pointer rounded-full font-semibold text-xs shadow-sm">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  )
}
