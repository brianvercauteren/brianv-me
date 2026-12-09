"use client"

import { useState, type CSSProperties } from "react"
import { ArrowUpRight, Pause, Play } from "lucide-react"

import { ComplexitySlider } from "@/components/home/loops/complexity-slider"
import { FoundationCascade } from "@/components/home/loops/foundation-cascade"
import { TeamChord } from "@/components/home/loops/team-chord"
import { UsersSeesaw } from "@/components/home/loops/users-seesaw"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"
import { principles } from "@/lib/principles"
import { site } from "@/lib/site"

const USERS_INDEX = 0
const COMPLEXITY_INDEX = 1
const FOUNDATIONS_INDEX = 2
const TEAMS_INDEX = 3

export function HowIWork() {
  const [playing, setPlaying] = useState(true)

  return (
    <section
      aria-labelledby="how-i-work-heading"
      className="col-span-full flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--section-gap)"
    >
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain flex items-center justify-between gap-4">
        <h2 id="how-i-work-heading" className="text-heading text-balance">
          How I work
        </h2>
        <Button
          variant="ghost"
          size="icon"
          aria-label={playing ? "Pause animations" : "Play animations"}
          aria-pressed={!playing}
          onClick={() => setPlaying((current) => !current)}
          className="motion-reduce:hidden"
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </Button>
      </ScrollReveal>
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain">
        <p className="text-body text-foreground-soft text-pretty max-w-prose">
          Because my process changes with each project, I try to stay grounded in these core principles:
        </p>
      </ScrollReveal>
      <ScrollReveal
        as="ul"
        className="bv-reveal bv-focus-in bv-focus-plain grid auto-rows-auto grid-cols-1 gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {principles.map((principle, index) => (
          <li
            key={principle.title}
            className="bv-focus-in bv-focus-sequence bv-reveal-item row-span-3 grid grid-rows-subgrid gap-y-1"
            style={{ "--bv-index": index + 1 } as CSSProperties}
          >
            <div
              aria-hidden="true"
              className="mb-3 flex size-32 items-center justify-center justify-self-start"
            >
              {index === USERS_INDEX && <UsersSeesaw playing={playing} />}
              {index === COMPLEXITY_INDEX && <ComplexitySlider playing={playing} />}
              {index === FOUNDATIONS_INDEX && <FoundationCascade playing={playing} />}
              {index === TEAMS_INDEX && <TeamChord playing={playing} />}
            </div>
            <h3 className="text-title text-pretty">{principle.title}</h3>
            <p className="text-small text-foreground-soft text-pretty">{principle.body}</p>
          </li>
        ))}
      </ScrollReveal>
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain pt-6">
        <p className="text-small text-foreground-soft text-pretty">
          Curious how I work with AI?{" "}
          <a
            href={site.buildStory}
            target="_blank"
            rel="noopener noreferrer"
            className="bv-inline-link whitespace-nowrap"
          >
            Read how I built this site
            <span className="sr-only"> (opens in new tab)</span>
            <ArrowUpRight
              aria-hidden="true"
              className="bv-nudge bv-nudge-up-right ml-0.5 inline size-3.5 align-[-0.125em]"
            />
          </a>
        </p>
      </ScrollReveal>
    </section>
  )
}
