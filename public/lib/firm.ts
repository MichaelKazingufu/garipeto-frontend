export const firm = {
  name: "Moreau & Partners",
  shortName: "Moreau",
  tagline: "Restoring lives with clear counsel.",
  description:
    "A Paris family and general-practice firm helping people through divorce, custody, and the legal questions that follow.",
  phone: "+33 1 42 65 18 90",
  email: "contact@moreau-partners.law",
  address: "12 Rue de la Boétie",
  city: "75008 Paris, France",
  hours: "Monday–Friday, 9:00–18:30",
  hoursNote: "Consultations by appointment, including evenings on request.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/practice-areas",
    label: "Practice Areas",
    children: [
      { href: "/practice-areas/family-law", label: "Family Law" },
      { href: "/practice-areas/business-law", label: "Business Law" },
      { href: "/practice-areas/criminal-defense", label: "Criminal Defense" },
      { href: "/practice-areas/real-estate", label: "Real Estate" },
    ],
  },
  { href: "/#insights", label: "Insights" },
  {
    href: "/attorneys",
    label: "Pages",
    children: [
      { href: "/attorneys", label: "Attorneys" },
      { href: "/contact", label: "Consultation" },
    ],
  },
  { href: "/contact", label: "Contact" },
] as const;

export const practiceAreas = [
  {
    slug: "family-law",
    title: "Child Custody & Support",
    summary:
      "Parenting plans, maintenance, and protective arrangements that put children first.",
    intro:
      "Family matters require both technical precision and a steady hand. We help clients protect their interests while keeping proceedings as constructive as the situation allows.",
    services: [
      "Divorce and legal separation",
      "Child custody and maintenance",
      "Marital property and prenuptial agreements",
      "Succession and estate planning",
      "International family issues",
    ],
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "business-law",
    title: "Divorce Consultation",
    summary:
      "A clear first conversation about options, timing, and what a fair outcome can look like.",
    intro:
      "We advise individuals and family businesses when a separation collides with companies, contracts, and shared assets.",
    services: [
      "Company formation and governance",
      "Commercial contracts and negotiations",
      "Shareholder and partnership disputes",
      "Mergers, acquisitions, and joint ventures",
      "Regulatory and compliance advice",
    ],
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "criminal-defense",
    title: "Property Division",
    summary:
      "Careful accounting of marital property, homes, and professional interests.",
    intro:
      "When liberty, reputation, or high-stakes assets are at issue, we provide rigorous advocacy at every stage.",
    services: [
      "White-collar and financial crime",
      "Police custody and investigations",
      "Trial advocacy before the Tribunal correctionnel",
      "Appeals and post-conviction strategy",
      "Victims’ representation in criminal proceedings",
    ],
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "real-estate",
    title: "Real Estate & Housing",
    summary:
      "Acquisitions, leases, and disputes for private and professional clients.",
    intro:
      "Paris property transactions and construction projects demand careful due diligence and firm negotiation.",
    services: [
      "Residential and commercial acquisitions",
      "Lease drafting and eviction proceedings",
      "Construction and contractor disputes",
      "Co-ownership (copropriété) issues",
      "Planning and administrative authorizations",
    ],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export type PracticeArea = (typeof practiceAreas)[number];

export const attorneys = [
  {
    initials: "CM",
    name: "Claire Moreau",
    role: "Managing Partner",
    focus: "Family Law",
    bio: "Claire founded the firm after a decade advising families and mid-market companies in Paris. She leads strategy across the practice.",
    languages: "French, English",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    initials: "JB",
    name: "Julien Bertrand",
    role: "Partner",
    focus: "Criminal Defense",
    bio: "Julien appears regularly before the Paris criminal courts and is known for meticulous preparation in sensitive matters.",
    languages: "French, English",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    initials: "AR",
    name: "Amélie Rousseau",
    role: "Partner",
    focus: "Family Law",
    bio: "Amélie advises on divorce, custody, and cross-border family disputes. Clients value her calm manner and practical outcomes.",
    languages: "French, English, Spanish",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  },
  {
    initials: "TK",
    name: "Thomas Keller",
    role: "Partner",
    focus: "Real Estate",
    bio: "Thomas handles property acquisitions and construction litigation after years in-house with a Paris developer.",
    languages: "French, English, German",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
  },
] as const;

export const testimonials = [
  {
    quote:
      "I can’t thank Moreau & Partners enough for their unwavering support during my divorce. Their team guided me with compassion and expertise, making a challenging process feel manageable.",
    name: "Alex Stokes",
    role: "Private client",
    date: "10 October 2024",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote:
      "During a difficult family proceeding, counsel was both precise and humane. We always knew the next step and why it mattered.",
    name: "Ben Stokes",
    role: "Private client",
    date: "10 October 2024",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
  },
  {
    quote:
      "On a time-sensitive Paris acquisition, the team caught issues our previous advisors had missed. Closing stayed on schedule.",
    name: "H. Laurent",
    role: "Managing director",
    date: "18 January 2025",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80",
  },
] as const;

export const caseStudies = [
  {
    title: "A successful custody resolution that secured the best interests of the children.",
    text: "We’re not just lawyers; we’re your partners in starting a new chapter. We offer post-divorce support and resources.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Negotiating a fair property split without a prolonged courtroom fight.",
    text: "Clear accounting, calm negotiation, and a settlement both sides could live with.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export const posts = [
  {
    tag: "#Legal Assessment",
    title: "Navigating co-parenting law challenges after divorce",
    text: "Child custody is a central concern in many divorces. We’ll explore the different paths available.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "#Property Division",
    title: "The different types of divorce: which one is right for you?",
    text: "Understanding the legal and financial questions before they become urgent.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "#Child Custody & Support",
    title: "Divorce and child custody: putting children first",
    text: "A practical guide to building a calmer next chapter for the people who matter most.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export function getPracticeArea(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}
