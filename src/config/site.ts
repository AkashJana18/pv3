import { env } from "@/lib/env"
import type { SiteConfig, SocialLink } from "@/types/portfolio"

const optionalSocialLinks: SocialLink[] = [
  {
    label: "Email",
    href: env.contactEmail ? `mailto:${env.contactEmail}` : "",
    displayPath: env.contactEmail ? `email/${env.contactEmail}` : undefined,
  },
  {
    label: "LinkedIn",
    href: env.linkedInUrl ?? "",
    displayPath: "linkedin/akashjana",
    sameAs: true,
  },
  {
    label: "X",
    href: env.xUrl ?? "",
    displayPath: "x/akashjana__",
    sameAs: true,
  },
  {
    label: "DEV.to",
    href: env.devToUrl ?? "",
    displayPath: "dev.to/akashjana",
    sameAs: true,
  },
  {
    label: "Medium",
    href: env.mediumUrl ?? "",
    displayPath: "medium/akashjana663",
    sameAs: true,
  },
].filter((link) => Boolean(link.href))

export const siteConfig: SiteConfig = {
  site: {
    name: "Akash Jana",
    title: "Akash Jana · Solana / Rust Engineer",
    description:
      "Akash Jana is a Solana and full-stack engineer building consensus simulators, VM conformance tooling, and trading products with Rust and TypeScript.",
    url: env.siteUrl,
    locale: "en_IN",
  },
  person: {
    name: "Akash Jana",
    givenName: "Akash",
    familyName: "Jana",
    role: "Solana / Rust Engineer · Full-Stack",
    summary:
      "Hi, I’m Akash, a Solana and full-stack engineer based in Mumbai. I work in Rust and TypeScript on consensus simulators, VM conformance tooling, and the interfaces that make them usable.",
    location: "Mumbai, IN",
    timeZone: "Asia/Kolkata",
    weather: {
      latitude: env.weatherLatitude,
      longitude: env.weatherLongitude,
    },
    solanaAddress: "akashwkxo63PraND3jqvUe1VZz4EGirXsGNPdcBYHKX",
    githubUsername: env.githubUsername,
    portraitUrl: "/formal-me.jpg",
  },
  summary: [
    [
      { text: "Solana Fellow at " },
      {
        text: "Superteam",
        href: "https://superteam.fun/",
        emphasis: true,
      },
      {
        text: ", selected from 893 applicants and building with the global Solana community.",
      },
    ],
    [
      {
        text: "I build consensus simulators and VM conformance tooling in Rust, then ship the interfaces that make them usable.",
      },
    ],
    [
      { text: "I’ve earned " },
      {
        text: "$7.2k+ ",
        emphasis: true,
      },
      { text: "through open-source contributions and bounties." },
    ],
    [
      {
        text: "Previously supported developer and community operations at ",
      },
      {
        text: "Storacha",
        href: "https://storacha.network/",
        emphasis: true,
      },
      { text: "." },
    ],
    [
      { text: "Open-source contributor with " },
      {
        text: "Protocol Labs Dev Guild",
        href: "https://protocol.ai/",
        emphasis: true,
      },
      {
        text: ", working on developer tooling and community-led technical projects.",
      },
    ],

    [
      {
        text: "I care about useful software, precise technical writing, and products that stay simple under pressure.",
      },
    ],
  ],
  socialLinks: [
    {
      label: "Resume",
      href: "/Akash-Jana-Resume.pdf",
      displayPath: "resume.pdf",
    },
    {
      label: "GitHub",
      href: `https://github.com/${env.githubUsername}`,
      displayPath: `github/${env.githubUsername}`,
      sameAs: true,
    },
    ...optionalSocialLinks,
  ],
  fallbackProjects: [
    {
      id: "edgerunner",
      name: "edgerunner",
      displayName: "EdgeRunner",
      description:
        "Rust-first trading infrastructure focused on fast, reliable execution paths.",
      primaryLanguage: "Rust",
      stars: 0,
      url: "https://github.com/AkashJana18/edgerunner",
      homepageUrl: null,
    },
    {
      id: "perplab",
      name: "perplab",
      displayName: "PerpLab",
      description:
        "A compact central limit order book perpetual futures exchange built in Rust.",
      primaryLanguage: "TypeScript",
      stars: 0,
      url: "https://github.com/AkashJana18/perplab",
      homepageUrl: null,
    },
    {
      id: "herdr-scratch",
      name: "herdr-scratch",
      displayName: "herdr-scratch",
      description:
        "Persistent scratchpads for Herdr, paving the way for floating utility panes.",
      primaryLanguage: "Rust",
      stars: 0,
      url: "https://github.com/AkashJana18/herdr-scratch",
      homepageUrl: null,
    },
    {
      id: "glyphix",
      name: "glyphix",
      displayName: "Glyphix",
      description: "A GIF-to-ASCII terminal renderer written in Rust.",
      primaryLanguage: "Rust",
      stars: 1,
      url: "https://github.com/AkashJana18/glyphix",
      homepageUrl: "https://youtu.be/Fd0-qCSlU10?si=rOt4YK5eRtzltAYl",
    },
    {
      id: "macfolio",
      name: "macfolio",
      displayName: "Macfolio",
      description: "A macOS-inspired portfolio built with GSAP.",
      primaryLanguage: "JavaScript",
      stars: 0,
      url: "https://github.com/AkashJana18/macfolio",
      homepageUrl: "https://akash-macfolio.vercel.app/",
      alwaysInclude: true,
    },
  ],
  fallbackArticles: [],
}
