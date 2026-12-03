import Link from 'next/link'
import { getPublicPortfolio } from '@/lib/portfolio/queries'
import PublicPortfolio from '@/components/portfolio/PublicPortfolio'
export const metadata = { title: 'A little inspiration | PortfolioGenie' }
export default async function ExamplePage() {
  const portfolio = await getPublicPortfolio('sara-ahmed')
  if (!portfolio)
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
        <h1 className="text-3xl font-bold">Your story could be the first.</h1>
        <p className="text-[15px] text-slate-500">
          Our example is being refreshed. Start a portfolio of your own.
        </p>
        <Link className="text-[15px] font-semibold text-violet-600" href="/studio">
          Start free →
        </Link>
      </main>
    )
  return <PublicPortfolio data={portfolio} example />
}
