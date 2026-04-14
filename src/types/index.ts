export interface NewsArticle {
  id: string
  externalId: string
  title: string
  description: string | null
  content: string | null
  summary: string | null
  mainPoints: string[]
  category: string
  source: string
  author: string | null
  url: string
  imageUrl: string | null
  publishedAt: string
  country: 'india' | 'global'
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
}

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Sports', slug: 'sports', description: 'Sports news and updates', icon: 'Trophy' },
  { id: '2', name: 'Food', slug: 'food', description: 'Food and culinary news', icon: 'Utensils' },
  { id: '3', name: 'War', slug: 'war', description: 'War and conflict news', icon: 'Shield' },
  { id: '4', name: 'Technology', slug: 'technology', description: 'Tech and innovation news', icon: 'Cpu' },
  { id: '5', name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and celebrity news', icon: 'Film' },
  { id: '6', name: 'Business', slug: 'business', description: 'Business and finance news', icon: 'TrendingUp' },
  { id: '7', name: 'Health', slug: 'health', description: 'Health and medical news', icon: 'Heart' },
  { id: '8', name: 'World', slug: 'world', description: 'World news and global events', icon: 'Globe' },
]

export type CountryFilter = 'all' | 'india' | 'global'