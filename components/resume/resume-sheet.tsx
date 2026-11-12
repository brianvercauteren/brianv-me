import { Fragment } from "react"

import { SealOutline } from "@/components/resume/seal-outline"
import type { Resume } from "@/lib/resume"

// Keep in step with --paper-width, --paper-height and --paper-margin in
// app/globals.css (an @page rule can't read variables). The margin lives on
// the page when printing, so a resume that runs to a second page keeps it.
const pageRule = "@page { size: 8.5in 11in; margin: 0.5in; }"

/** Renders **marked** figures in the accent color. The accent is only for numbers. */
function Rich({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-primary">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="bv-eyebrow border-b border-border pb-1 font-sans text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  )
}

/**
 * One resume on a US Letter sheet. Single column, real text and standard
 * section headings, so applicant tracking systems read it in order.
 * Everything visual comes from the paper theme's semantic tokens.
 */
export function ResumeSheet({ resume }: { resume: Resume }) {
  return (
    <article
      data-theme="paper"
      data-resume={resume.slug}
      data-resume-output={resume.output}
      className="flex min-h-(--paper-height) w-(--paper-width) shrink-0 flex-col gap-3 p-(--paper-margin) shadow-raised print:min-h-0 print:w-auto print:p-0 print:shadow-none"
    >
      <style>{pageRule}</style>

      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-heading">{resume.name}</h1>
          <p className="font-semibold text-primary">{resume.headline}</p>
          <ul className="flex flex-wrap gap-x-2 text-small text-foreground-soft">
            {resume.contact.map((item, index) => (
              <li key={item.label} className="flex gap-x-2">
                {index > 0 ? <span aria-hidden="true">·</span> : null}
                {item.href ? <a href={item.href}>{item.label}</a> : item.label}
              </li>
            ))}
          </ul>
        </div>
        <SealOutline size={48} className="shrink-0" />
      </header>

      <Section title="Summary">
        <p className="text-pretty">
          <Rich text={resume.summary} />
        </p>
      </Section>

      <Section title="Experience">
        <div className="flex flex-col gap-3">
          {resume.experience.map((employer) => (
            <div key={employer.name} className="flex flex-col gap-2">
              <h3 className="text-title">
                {employer.name}
                {employer.note ? (
                  <span className="font-sans text-small font-normal text-muted-foreground">
                    {"  "}
                    {employer.note}
                  </span>
                ) : null}
              </h3>
              {employer.roles.map((role) => (
                <div key={`${role.title}-${role.dates}`} className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-semibold">
                      {role.title}
                      {role.team ? (
                        <span className="font-normal text-foreground-soft">, {role.team}</span>
                      ) : null}
                    </h4>
                    <p className="shrink-0 text-small text-muted-foreground">{role.dates}</p>
                  </div>
                  <ul className="flex list-disc flex-col gap-0.5 pl-4 marker:text-muted-foreground">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="text-pretty">
                        <Rich text={bullet} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="flex flex-col gap-0.5">
          {resume.skills.map((group) => (
            <div key={group.label} className="flex gap-2">
              <dt className="w-20 shrink-0 font-semibold">{group.label}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={resume.certifications?.length ? "Education and certifications" : "Education"}>
        <div>
          {resume.education.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {resume.certifications?.length ? <p>{resume.certifications.join(" · ")}</p> : null}
        </div>
      </Section>
    </article>
  )
}
