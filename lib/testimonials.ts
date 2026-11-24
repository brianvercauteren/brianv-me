export type NoteColor = "sun" | "leaf" | "sky" | "rose" | "plum" | "clay"

export type NoteSize = "lg" | "md" | "sm"

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  color: NoteColor
  size: NoteSize
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Brian is an outstanding product designer and a wonderful teammate… He is collaborative, open to feedback, and works with impressive speed and thoughtfulness.",
    name: "Kira Willner",
    title: "SVP of Business & Product Strategy, Wealth & Investing",
    company: "Dow\u00A0Jones",
    color: "rose",
    size: "lg",
  },
  {
    quote:
      "He has a proven track record of dramatically improving product performance through careful consideration of the users' needs.",
    name: "Seth Archer",
    title: "VP of Product & Business Strategy",
    company: "Dow\u00A0Jones",
    color: "sun",
    size: "lg",
  },
  {
    quote:
      "I was constantly impressed by his sharp eye for detail and his ability to make complex designs look beautifully intuitive.",
    name: "Jia Dong",
    title: "Senior Director of Business & Product Strategy",
    company: "Dow\u00A0Jones",
    color: "sky",
    size: "md",
  },
  {
    quote:
      "Brian is a phenomenal UX strategist and Product Designer who masterfully balances business objectives with user-centered philosophy.",
    name: "Dewey Northington",
    title: "Former Design Manager",
    company: "Dow\u00A0Jones",
    color: "plum",
    size: "md",
  },
  {
    quote:
      "Brian… helped turn unclear problems into structured direction, and balanced user needs, business goals, and technical constraints.",
    name: "Elena Zou",
    title: "Product Designer II",
    company: "Amazon",
    color: "leaf",
    size: "md",
  },
  {
    quote: "Extremely thoughtful, clean designs, very forward-thinking.",
    name: "John James",
    title: "Senior Product Designer",
    company: "The\u00A0Wall\u00A0Street\u00A0Journal",
    color: "clay",
    size: "sm",
  },
]
