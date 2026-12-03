import { notFound } from 'next/navigation'
import { getPortfolioSlugs, getPublicPortfolio } from '@/lib/portfolio/queries'
import PublicPortfolio from '@/components/portfolio/PublicPortfolio'

export const revalidate = false
export async function generateStaticParams() {
  return getPortfolioSlugs()
}
export async function generateMetadata({ params }) {
  const { slug } = await params
  const portfolio = await getPublicPortfolio(slug)
  return {
    title: portfolio
      ? `${portfolio.name} — ${portfolio.title} | PortfolioGenie`
      : 'Portfolio not found | PortfolioGenie',
  }
}
export default async function PortfolioPage({ params }) {
  const { slug } = await params
  const portfolio = await getPublicPortfolio(slug)
  if (!portfolio) notFound()
  return <PublicPortfolio data={portfolio} />
}
