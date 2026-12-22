import { usePageMeta } from '../components/usePageMeta'
import { CinematicHero } from '../components/v2/CinematicHero'
import { IntroStory } from '../components/v2/IntroStory'
import { DivisionPanels } from '../components/v2/DivisionPanels'
import { EngineeringStory } from '../components/v2/EngineeringStory'
import { ModelSection } from '../components/v2/ModelSection'
import { ProcessFlow } from '../components/v2/ProcessFlow'
import { IndustryExplorer } from '../components/v2/IndustryExplorer'
import { WorkforceStory } from '../components/v2/WorkforceStory'
import { CinematicTimeline } from '../components/v2/CinematicTimeline'
import { LogoWall, TestimonialStage, ConversionBand } from '../components/v2/Closing'

/** Home — "SAN Engineering in Motion": one continuous narrative, each section with its own composition. */
export default function Home() {
  usePageMeta('home')
  return (
    <>
      <CinematicHero />
      <IntroStory />
      <DivisionPanels />
      <EngineeringStory />
      <ModelSection />
      <ProcessFlow />
      <IndustryExplorer />
      <WorkforceStory />
      <CinematicTimeline />
      <LogoWall />
      <TestimonialStage />
      <ConversionBand />
    </>
  )
}
