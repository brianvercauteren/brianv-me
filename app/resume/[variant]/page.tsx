import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { Suspense } from "react"

import { ResumeSheet } from "@/components/resume/resume-sheet"
import { getResume, publishedResumes } from "@/lib/resume"

// The page `npm run resume:pdf` prints. It sits outside the (site) group, so
// it has no header or footer. The PDF is the canonical resume; this page is
// its template and stays out of search results.

type ResumePageProps = {
  params: Promise<{ variant: string }>
}

export function generateStaticParams() {
  return publishedResumes.map((resume) => ({ variant: resume.slug }))
}

export async function generateMetadata({ params }: ResumePageProps): Promise<Metadata> {
  const { variant } = await params
  const resume = getResume(variant)
  if (!resume) return {}
  // Becomes the PDF's title.
  return { title: { absolute: `${resume.name} · Resume` }, robots: { index: false } }
}

export default function ResumePage({ params }: ResumePageProps) {
  return (
    <main className="flex flex-1 justify-center overflow-x-auto bg-muted p-8 print:block print:overflow-visible print:bg-transparent print:p-0">
      <Suspense fallback={null}>
        <ResumeContent params={params} />
      </Suspense>
    </main>
  )
}

async function ResumeContent({ params }: ResumePageProps) {
  const { variant } = await params
  const resume = getResume(variant)
  if (!resume) notFound()
  // Tailored resumes are for one application. They never go on the live site.
  if (!resume.published && process.env.NODE_ENV === "production") redirect("/")

  return <ResumeSheet resume={resume} />
}
