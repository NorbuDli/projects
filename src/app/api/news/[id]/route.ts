import { NextRequest, NextResponse } from 'next/server'

const NEWS_DATA: Record<string, any> = {
  'news-1': {
    id: 'news-1',
    externalId: 'ext-1',
    title: 'India Wins Historic T20 World Cup in Thrilling Final',
    description: 'India defeated Australia in a dramatic final at Barbados, securing their second T20 World Cup title after 17 years.',
    content: 'In a match that will be remembered for generations, India chased down a challenging target of 180 runs in the final over. Captain Rohit Sharma led from the front with a brilliant 76-run innings, while young leg-spinner Ravi Bishnoi held his nerve in the final over to seal a memorable victory. The win was celebrated across India with fireworks and midnight parties.',
    category: 'sports',
    source: 'Sports Today',
    author: 'Raj Kumar',
    url: 'https://example.com/news/1',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
    publishedAt: '2024-06-29T14:30:00Z',
    country: 'india',
  },
  'news-2': {
    id: 'news-2',
    externalId: 'ext-2',
    title: 'Tech Giants Announce Major AI Partnership',
    description: 'Leading technology companies join forces to establish ethical AI development standards and share research.',
    content: 'In a groundbreaking move, Google, Microsoft, OpenAI, and Anthropic have announced a collaborative initiative to establish industry-wide standards for ethical AI development. The coalition will invest $5 billion over five years and create an independent oversight board.',
    category: 'technology',
    source: 'Tech Weekly',
    author: 'Sarah Chen',
    url: 'https://example.com/news/2',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    publishedAt: '2024-06-29T10:00:00Z',
    country: 'global',
  },
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const news = NEWS_DATA[id]

  if (!news) {
    return NextResponse.json(
      { error: 'Article not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(news)
}