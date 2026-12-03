import HeroSection from './HeroSection.jsx'
import WhyPortfolioGenieSection from './WhyPortfolioGenieSection.jsx'
import HowItWorksSection from './HowItWorksSection.jsx'

export default function HomePageView(props) {
  return (
    <div>
      <HeroSection {...props} />
      <WhyPortfolioGenieSection />
      <HowItWorksSection onStart={() => props.navigate('source')} />
    </div>
  )
}
