import { pageMetadata, siteName } from "@/lib/metadata"
import { homeDescription } from "@/lib/site"
import { HomeIntro } from "@/components/home/home-intro"
import { CaseStudyList } from "@/components/home/case-study-list"
import { HowIWork } from "@/components/home/how-i-work"
import { Testimonials } from "@/components/home/testimonials"

export const metadata = pageMetadata({
  title: { absolute: `${siteName} · Product Designer` },
  description: homeDescription,
  path: "/",
})

export default function Home() {
  return (
    <main id="top" className="mx-auto grid w-full max-w-[80rem] grid-cols-1 px-(--gutter) min-[1100px]:grid-cols-[minmax(320px,1fr)_minmax(0,760px)] min-[1100px]:gap-x-(--column-gap)">
      <div className="min-[1100px]:col-span-full min-[1100px]:grid min-[1100px]:grid-cols-subgrid">
        <HomeIntro />
        <CaseStudyList />
      </div>
      <HowIWork />
      <Testimonials />
    </main>
  )
}
