'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Menu, X, Globe, Flag } from 'lucide-react'
import { CATEGORIES, CountryFilter } from '@/types'

interface NavbarProps {
  country: CountryFilter
  onCountryChange: (country: CountryFilter) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export default function Navbar({ country, onCountryChange, searchQuery, onSearchChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold text-primary hidden sm:block">NewsHub</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className={`hidden md:flex items-center bg-gray-100 rounded-lg p-1 ${isSearchOpen ? 'w-64' : ''}`}>
              <Search className="w-4 h-4 text-text-secondary ml-2" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-sm px-2 py-1 w-40 focus:w-56 transition-all"
              />
            </div>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 text-text-secondary hover:text-primary"
            >
              <Search className="w-5 h-5" />
            </button>

            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onCountryChange('india')}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  country === 'india' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary hover:text-primary'
                }`}
              >
                <Flag className="w-3 h-3" />
                <span className="hidden sm:inline">India</span>
              </button>
              <button
                onClick={() => onCountryChange('global')}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  country === 'global' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary hover:text-primary'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span className="hidden sm:inline">Global</span>
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-text-secondary hover:text-primary"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div className="md:hidden pb-3">
            <div className="flex items-center bg-gray-100 rounded-lg p-2">
              <Search className="w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-sm px-2 flex-1"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Categories</div>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="block px-3 py-2 text-sm font-medium text-text-secondary hover:text-primary hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}