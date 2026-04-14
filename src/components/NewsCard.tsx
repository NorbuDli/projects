'use client'

import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'
import { NewsArticle } from '@/types'
import { formatTimeAgo, getCategoryColor, truncateText, cn } from '@/lib/utils'

interface NewsCardProps {
  article: NewsArticle
  featured?: boolean
}

export default function NewsCard({ article, featured = false }: NewsCardProps) {
  return (
    <article className={cn(
      'group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300',
      featured && 'md:grid md:grid-cols-2 md:gap-6'
    )}>
      {article.imageUrl && (
        <div className={cn(
          'relative overflow-hidden bg-gray-100',
          featured ? 'md:h-full md:min-h-[300px]' : 'h-48'
        )}>
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className={cn('px-2.5 py-1 text-xs font-medium rounded-full border', getCategoryColor(article.category))}>
              {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
            </span>
          </div>
        </div>
      )}

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs text-text-secondary mb-2">
          <span className="font-medium text-primary">{article.source}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{formatTimeAgo(article.publishedAt)}</span>
          </div>
        </div>

        <h2 className={cn(
          'font-semibold text-text-primary group-hover:text-primary transition-colors',
          featured ? 'text-xl sm:text-2xl mb-3' : 'text-base mb-2'
        )}>
          {article.title}
        </h2>

        {article.description && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">
            {truncateText(article.description, featured ? 180 : 120)}
          </p>
        )}

        {article.summary && (
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <p className="text-sm text-text-secondary">
              <span className="font-medium text-primary">AI Summary: </span>
              {truncateText(article.summary, featured ? 200 : 100)}
            </p>
          </div>
        )}

        <Link
          href={`/topic/${article.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors"
        >
          Read full summary
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  )
}