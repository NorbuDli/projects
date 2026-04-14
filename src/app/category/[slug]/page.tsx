'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import NewsCard from '@/components/NewsCard'
import Footer from '@/components/Footer'
import { CATEGORIES, CountryFilter, NewsArticle } from '@/types'

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const [country, setCountry] = useState<CountryFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [news, setNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)

  const category = CATEGORIES.find(c => c.slug === slug)

  useEffect(() => {
    async function fetchNews() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        params.set('category', slug)
        if (country !== 'all') params.set('country', country)
        if (searchQuery) params.set('search', searchQuery)

        const res = await fetch(`/api/news?${params.toString()}`)
        const data = await res.json()
        setNews(data.articles || [])
      } catch (err) {
        console.error('Error fetching news:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
  }, [slug, country, searchQuery])

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar country={country} onCountryChange={setCountry} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text-primary mb-2">Category not found</h1>
            <p className="text-text-secondary">The category you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar country={country} onCountryChange={setCountry} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
            <a href="/" className="hover:text-primary">Home</a>
            <span>/</span>
            <span className="text-text-primary">{category.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2">{category.name} News</h1>
          <p className="text-text-secondary">{category.description || `Latest ${category.name} news and updates`}</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📰</div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No news in this category</h3>
            <p className="text-text-secondary">Check back later for {category.name.toLowerCase()} updates</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}