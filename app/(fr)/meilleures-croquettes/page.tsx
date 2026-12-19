import type { Metadata } from 'next'
import { ClassementPage } from '@/components/classement/ClassementPage'
import { segmentBySlug, type RankSegment } from '@/lib/scanner/rankings'
import { segmentMetadata } from './segment-meta'

export const revalidate = 3600
const segment = segmentBySlug('tous') as RankSegment

export function generateMetadata(): Promise<Metadata> {
  return segmentMetadata(segment)
}

export default function Page() {
  return <ClassementPage segment={segment} />
}
