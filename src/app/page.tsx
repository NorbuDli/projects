'use client'

import { useState, useMemo, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import NewsCard from '@/components/NewsCard'
import Footer from '@/components/Footer'
import { CATEGORIES, CountryFilter, NewsArticle } from '@/types'

export default function Home() {
  const [country, setCountry] = useState<CountryFilter>('all')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [news, setNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchNews() {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (country !== 'all') params.set('country', country)
        if (selectedCategory) params.set('category', selectedCategory)
        if (searchQuery) params.set('search', searchQuery)

        const res = await fetch(`/api/news?${params.toString()}`)
        if (!res.ok) throw new Error('Failed to fetch news')
        
        const data = await res.json()
        setNews(data.articles || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    const debounce = setTimeout(fetchNews, 300)
    return () => clearTimeout(debounce)
  }, [country, selectedCategory, searchQuery])

  const filteredNews = useMemo(() => news, [news])

  const featuredNews = filteredNews[0]
  const otherNews = filteredNews.slice(1)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        country={country}
        onCountryChange={setCountry}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2">
            {selectedCategory 
              ? `${CATEGORIES.find(c => c.slug === selectedCategory)?.name || selectedCategory} News`
              : 'Latest News'
            }
          </h1>
          <p className="text-text-secondary">
            {country === 'india' 
              ? 'India-specific news with AI-powered summaries'
              : country === 'global' 
              ? 'Global news from around the world'
              : 'News from India and around the world'
            }
          </p>
        </div>

        {!searchQuery && !selectedCategory && (
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === null
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
              >
                All News
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat.slug
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {error && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">Error loading news</h3>
            <p className="text-text-secondary">{error}</p>
          </div>
        )}

        {!loading && !error && searchQuery && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-primary">
              Showing results for &quot;<span className="font-semibold">{searchQuery}</span>&quot; 
              ({filteredNews.length} articles found)
            </p>
          </div>
        )}

        {!loading && !error && featuredNews && !selectedCategory && !searchQuery && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
              Featured Story
            </h2>
            <NewsCard article={featuredNews} featured />
          </section>
        )}

        {!loading && !error && filteredNews.length > 0 ? (
          <section>
            <h2 className="text-xl font-semibold text-text-primary mb-4">
              {searchQuery ? 'Search Results' : selectedCategory ? `${CATEGORIES.find(c => c.slug === selectedCategory)?.name} News` : 'Recent Stories'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(selectedCategory || searchQuery ? filteredNews : otherNews).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        ) : !loading && !error && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📰</div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No news found</h3>
            <p className="text-text-secondary">Try adjusting your filters or search query</p>
            <button
              onClick={() => {
                setSelectedCategory(null)
                setSearchQuery('')
                setCountry('all')
              }}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-light transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}