import { AboutBoard } from "@/components/about/about-board"
import { AboutIntro } from "@/components/about/about-intro"

export default function AboutPage() {
  return (
    <main className="mx-auto grid w-full max-w-[80rem] grid-cols-1 px-(--gutter) min-[1100px]:grid-cols-[minmax(320px,1fr)_minmax(0,760px)] min-[1100px]:gap-x-(--column-gap)">
      <AboutIntro />
      <AboutBoard />
    </main>
  )
}
