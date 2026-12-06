import { Clock, Calendar } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface Props {
  publishedAt: string
  readingTime: number
  updatedAt?: string
}

const MONTH_KEYS = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
] as const

export function PostMeta({ publishedAt, readingTime, updatedAt }: Props) {
  const t = useTranslations('blogPostMeta')

  // Month names come from the message files, so Roman Urdu does not depend on browser locale data.
  function formatDate(iso: string): string {
    const d = new Date(iso)
    return t('date', {
      month: t(`months.${MONTH_KEYS[d.getUTCMonth()]}`),
      day: String(d.getUTCDate()),
      year: String(d.getUTCFullYear()),
    })
  }

  return (
    <div
      className="font-['Poppins'] flex flex-wrap items-center gap-4 text-[13px]"
      style={{ color: 'rgba(13,31,28,0.4)' }}
    >
      <span className="flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5" />
        {updatedAt ? t('updated', { date: formatDate(updatedAt) }) : formatDate(publishedAt)}
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5" />
        {t('readTime', { minutes: String(readingTime) })}
      </span>
    </div>
  )
}