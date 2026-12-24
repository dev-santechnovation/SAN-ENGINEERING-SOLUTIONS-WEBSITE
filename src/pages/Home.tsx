import { usePageMeta } from '../components/usePageMeta'
import { CinematicHero } from '../components/v2/CinematicHero'
import { IntroStory } from '../components/v2/IntroStory'
import { DivisionPanels } from '../components/v2/DivisionPanels'
import { ModelSection } from '../components/v2/ModelSection'
import { IndustryCards } from '../components/v2/IndustryCards'
import { LogoWall, TestimonialStage, ConversionBand } from '../components/v2/Closing'
import { HomeBlogs } from '../components/ui/HomeBlogs'
import { FeaturedWork } from '../components/ui/FeaturedWork'

/** Home — "SAN Engineering in Motion": one continuous narrative, each section with its own composition. */
export default function Home() {
  usePageMeta('home')
  return (
    <>
      <CinematicHero />
      <IntroStory />
      <DivisionPanels />
      <ModelSection />
      <IndustryCards />
      <FeaturedWork />
      <HomeBlogs />
      <LogoWall />
      <TestimonialStage />
      <ConversionBand />
    </>
  )
}
