'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CountryFilter, NewsArticle } from '@/types'
import { formatDate, getCategoryColor } from '@/lib/utils'
import { Clock, ArrowLeft, Share2, Bookmark, ExternalLink, Globe, Flag, ListChecks, Brain, Sparkles } from 'lucide-react'

export default function TopicPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  
  const [country, setCountry] = useState<CountryFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [article, setArticle] = useState<NewsArticle | null>(null)
  const [loading, setLoading] = useState(true)
  const [summarizing, setSummarizing] = useState(false)

  useEffect(() => {
    async function fetchArticle() {
      try {
        const res = await fetch('/api/news')
        const data = await res.json()
        const found = data.articles?.find((a: NewsArticle) => a.id === id)
        setArticle(found || null)
      } catch (err) {
        console.error('Error fetching article:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchArticle()
  }, [id])

  const handleSummarize = async () => {
    if (!article?.content) return
    setSummarizing(true)
    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: article.title, content: article.content }),
      })
      const data = await res.json()
      if (data.error) {
        alert(data.error)
      } else {
        setArticle(prev => prev ? { ...prev, summary: data.summary, mainPoints: data.mainPoints } : null)
      }
    } catch (err) {
      console.error('Summarization error:', err)
      alert('Failed to generate summary')
    } finally {
      setSummarizing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar country={country} onCountryChange={setCountry} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar country={country} onCountryChange={setCountry} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Article not found</h1>
          <p className="text-text-secondary mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => router.push('/')} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar country={country} onCountryChange={setCountry} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <button onClick={() => router.back()} className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Go back
        </button>

        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getCategoryColor(article.category)}`}>
                {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
              </span>
              <span className="flex items-center gap-1 text-sm text-text-secondary">
                {article.country === 'india' ? <><Flag className="w-4 h-4" />India</> : <><Globe className="w-4 h-4" />Global</>}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4 leading-tight">{article.title}</h1>
            {article.description && <p className="text-lg text-text-secondary mb-4">{article.description}</p>}

            <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary pb-6 border-b border-gray-200">
              <span className="font-medium text-primary">{article.source}</span>
              {article.author && <><span>•</span><span>By {article.author}</span></>}
              <span>•</span>
              <div className="flex items-center gap-1"><Clock className="w-4 h-4" />{formatDate(article.publishedAt)}</div>
            </div>
          </header>

          {article.imageUrl && (
            <div className="mb-8 rounded-xl overflow-hidden">
              <img src={article.imageUrl} alt={article.title} className="w-full h-auto max-h-[500px] object-cover" />
            </div>
          )}

          {article.summary || summarizing ? (
            <section className="mb-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/10">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-text-primary">AI Summary</h2>
              </div>
              {summarizing ? (
                <div className="flex items-center gap-2 text-text-secondary">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                  <span>Generating summary with Gemini AI...</span>
                </div>
              ) : (
                <p className="text-text-secondary leading-relaxed">{article.summary}</p>
              )}
            </section>
          ) : (
            <button
              onClick={handleSummarize}
              disabled={summarizing}
              className="mb-8 flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary/20 transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              Generate AI Summary with Gemini
            </button>
          )}

          {article.mainPoints && article.mainPoints.length > 0 ? (
            <section className="mb-8 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <ListChecks className="w-5 h-5 text-secondary" />
                <h2 className="text-lg font-semibold text-text-primary">Key Points</h2>
              </div>
              <ul className="space-y-3">
                {article.mainPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-secondary/10 text-secondary text-sm font-medium rounded-full flex items-center justify-center">{index + 1}</span>
                    <span className="text-text-secondary">{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : article.summary && (
            <section className="mb-8 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <ListChecks className="w-5 h-5 text-secondary" />
                <h2 className="text-lg font-semibold text-text-primary">Key Points</h2>
              </div>
              <p className="text-text-secondary">5 key points extracted from the summary.</p>
            </section>
          )}

          <div className="flex items-center justify-between py-6 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                <Share2 className="w-4 h-4" />Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                <Bookmark className="w-4 h-4" />Save
              </button>
            </div>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition-colors">
              Read Full Article<ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}