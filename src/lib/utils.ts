import { format, formatDistanceToNow, parseISO } from 'date-fns'

export function formatDate(dateString: string): string {
  const date = parseISO(dateString)
  return format(date, 'MMM d, yyyy')
}

export function formatTimeAgo(dateString: string): string {
  const date = parseISO(dateString)
  return formatDistanceToNow(date, { addSuffix: true })
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    sports: 'bg-green-100 text-green-800 border-green-200',
    food: 'bg-orange-100 text-orange-800 border-orange-200',
    war: 'bg-red-100 text-red-800 border-red-200',
    technology: 'bg-blue-100 text-blue-800 border-blue-200',
    entertainment: 'bg-purple-100 text-purple-800 border-purple-200',
    business: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    health: 'bg-pink-100 text-pink-800 border-pink-200',
    world: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  }
  return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200'
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export interface SummarizationResult {
  summary: string
  mainPoints: string[]
}

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

export async function summarizeWithGemini(
  title: string,
  content: string,
  apiKey: string
): Promise<SummarizationResult> {
  const prompt = `You are a news summarizer. Given a news article title and content, provide:
1. A brief 2-3 sentence summary
2. 5 key bullet points

Title: ${title}
Content: ${content}

Respond in JSON format:
{
  "summary": "your summary here",
  "mainPoints": ["point 1", "point 2", "point 3", "point 4", "point 5"]
}`

  try {
    const response = await fetch(
      `${GEMINI_API_URL}?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000,
          },
        }),
      }
    )

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      return {
        summary: parsed.summary || '',
        mainPoints: parsed.mainPoints || [],
      }
    }
    
    return { summary: text.substring(0, 200), mainPoints: [] }
  } catch (error) {
    console.error('Gemini summarization error:', error)
    throw error
  }
}