/** Single source of truth for the project's identity, SEO and author data. */
export const SITE = {
  info: {
    name: "shadcn/ui Dashboard",
    description:
      "A gallery of shadcn/ui components inside a dashboard, one page per component."
  },

  author: {
    name: "Angel DM",
    url: "https://angeldm.dev",
    github: "https://github.com/iangeldm",
    twitterHandle: "@iangeldm"
  },

  repository: "https://github.com/iangeldm/shadcn-ui-dashboard",

  seo: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    title: "shadcn/ui Dashboard",
    titleTemplate: "%s | shadcn/ui Dashboard",
    description:
      "A gallery of shadcn/ui components inside a dashboard, one page per component.",
    lang: "en",
    locale: "en_US",
    keywords: ["shadcn/ui", "radix ui", "dashboard", "nextjs"]
  }
} as const
