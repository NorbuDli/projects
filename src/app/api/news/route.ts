import { NextRequest, NextResponse } from 'next/server'

const CATEGORIES = ['sports', 'food', 'war', 'technology', 'entertainment', 'business', 'health', 'world']

const SAMPLE_NEWS = [
  { title: 'India wins T20 World Cup', category: 'sports', country: 'india' },
  { title: 'New AI breakthrough announced', category: 'technology', country: 'global' },
  { title: 'Stock markets reach record high', category: 'business', country: 'global' },
  { title: 'Bollywood star announces new film', category: 'entertainment', country: 'india' },
  { title: 'Global climate summit concludes', category: 'world', country: 'global' },
  { title: 'Revolutionary cancer treatment developed', category: 'health', country: 'global' },
  { title: 'India-Pakistan border tensions rise', category: 'war', country: 'india' },
  { title: 'Traditional Indian cuisine recognized by UNESCO', category: 'food', country: 'india' },
  { title: 'Apple unveils new AR glasses', category: 'technology', country: 'global' },
  { title: 'Indian football team signs foreign player', category: 'sports', country: 'india' },
]

function generateMockNews() {
  const sources = ['Times of India', 'Hindustan Times', 'The Hindu', 'Indian Express', 'BBC', 'Reuters', 'CNN', 'Al Jazeera']
  const authors = ['Raj Kumar', 'Priya Sharma', 'Amit Singh', 'Sarah Chen', 'John Doe', 'Maria Garcia', 'James Wilson']

  return SAMPLE_NEWS.map((item, index) => {
    const hoursAgo = Math.floor(Math.random() * 72)
    const publishedAt = new Date(Date.now() - hoursAgo * 60 * 60 * 1000).toISOString()
    
    return {
      id: `news-${index + 1}`,
      externalId: `ext-${index + 1}`,
      title: item.title,
      description: `This is a detailed description about ${item.title.toLowerCase()}. It covers the latest developments and provides comprehensive information about the topic.`,
      content: `Full article content about ${item.title}. This contains detailed information, expert analysis, and multiple perspectives on the subject matter.`,
      category: item.category,
      source: sources[Math.floor(Math.random() * sources.length)],
      author: authors[Math.floor(Math.random() * authors.length)],
      url: `https://example.com/news/${index + 1}`,
      imageUrl: `https://picsum.photos/seed/${index + 1}/800/400`,
      publishedAt,
      country: item.country,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  })
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const country = searchParams.get('country')
  const search = searchParams.get('search')

  let news = generateMockNews()

  if (category && category !== 'all') {
    news = news.filter(n => n.category === category)
  }

  if (country && country !== 'all') {
    news = news.filter(n => n.country === country)
  }

  if (search) {
    const query = search.toLowerCase()
    news = news.filter(n => 
      n.title.toLowerCase().includes(query) || 
      n.description.toLowerCase().includes(query)
    )
  }

  return NextResponse.json({ articles: news, total: news.length })
}