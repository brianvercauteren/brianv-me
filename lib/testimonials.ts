export type NoteColor = "sun" | "leaf" | "sky" | "rose"

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  color: NoteColor
  featured: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "He has a proven track record of dramatically improving product performance through careful consideration of the users' needs.",
    name: "[Name]",
    title: "[Title]",
    company: "[Company]",
    color: "sun",
    featured: true,
  },
  {
    quote:
      "I was constantly impressed by his sharp eye for detail and his ability to make complex designs look beautifully intuitive.",
    name: "[Name]",
    title: "[Title]",
    company: "[Company]",
    color: "sky",
    featured: false,
  },
  {
    quote:
      "Brian… helped turn unclear problems into structured direction, and balanced user needs, business goals, and technical constraints.",
    name: "[Name]",
    title: "[Title]",
    company: "[Company]",
    color: "leaf",
    featured: false,
  },
  {
    quote:
      "Brian is an outstanding product designer and a wonderful teammate… He is collaborative, open to feedback, and works with impressive speed and thoughtfulness.",
    name: "[Name]",
    title: "[Title]",
    company: "[Company]",
    color: "rose",
    featured: true,
  },
]
