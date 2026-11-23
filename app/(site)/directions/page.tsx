import { Suspense } from "react"
import { pageMetadata } from "@/lib/metadata"
import { homeDescription } from "@/lib/site"
import { HomeIntro } from "@/components/home/home-intro"
import { CaseStudyList } from "@/components/home/case-study-list"
import { DirectionSwitcher } from "@/components/direction-switcher"

// Temporary review page for comparing art directions. Not linked from the nav.
export const metadata = {
  ...pageMetadata({
    title: "Art directions",
    description: homeDescription,
    path: "/directions",
  }),
  robots: { index: false, follow: false },
}

export default function Directions() {
  return (
    <>
      <Suspense fallback={null}>
        <DirectionSwitcher />
      </Suspense>
      <main id="top" className="mx-auto grid w-full max-w-[80rem] grid-cols-1 px-(--gutter) min-[1100px]:grid-cols-[minmax(320px,1fr)_minmax(0,760px)] min-[1100px]:gap-x-(--column-gap)">
        <HomeIntro />
        <CaseStudyList />
      </main>
    </>
  )
}
