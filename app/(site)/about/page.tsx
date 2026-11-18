import { AboutBoard } from "@/components/about/about-board"
import { AboutIntro } from "@/components/about/about-intro"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  title: "About",
  description:
    "Brian Vercauteren is a product designer from Charlotte, North Carolina, living in San Francisco. Away from the screen: tennis, singing and travel.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <main id="top" className="mx-auto grid w-full max-w-[80rem] grid-cols-1 px-(--gutter) min-[1100px]:grid-cols-[minmax(320px,1fr)_minmax(0,760px)] min-[1100px]:gap-x-(--column-gap)">
      <AboutIntro />
      <AboutBoard />
    </main>
  )
}
