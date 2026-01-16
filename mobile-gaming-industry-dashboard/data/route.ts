import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

const getWeekInfo = (now: Date) => {
  const weekStart = new Date(now)
  const dayOffset = (weekStart.getDay() + 6) % 7
  weekStart.setDate(weekStart.getDate() - dayOffset)
  weekStart.setHours(0, 0, 0, 0)

  const nextUpdate = new Date(weekStart)
  nextUpdate.setDate(weekStart.getDate() + 7)

  return {
    weekOf: formatDate(weekStart),
    nextUpdate: formatDate(nextUpdate),
  }
}

const headlineMetrics = [
  {
    label: "Weekly mobile revenue",
    value: "$1.72B",
    change: "+2.8% WoW",
    trend: "up",
    context: "Top grossing iOS and Android titles.",
  },
  {
    label: "Quarterly revenue run-rate",
    value: "$6.9B",
    change: "+3.1% QoQ",
    trend: "up",
    context: "Trailing 13-week grossing estimates.",
  },
  {
    label: "Open roles tracked",
    value: "4,820",
    change: "+6.1% WoW",
    trend: "up",
    context: "Across 318 studios hiring globally.",
  },
  {
    label: "Average time-to-fill",
    value: "39 days",
    change: "4 days faster",
    trend: "up",
    context: "Senior engineering and live ops roles.",
  },
] as const

const leaders = [
  {
    rank: 1,
    company: "Tencent Games",
    headquarters: "Shenzhen, China",
    portfolio: "Honor of Kings, PUBG Mobile, Arena Breakout",
    marketShare: "18.2%",
    weeklyChange: "+0.6%",
    hiringMomentum: "Steady",
    openRoles: 164,
  },
  {
    rank: 2,
    company: "NetEase Games",
    headquarters: "Hangzhou, China",
    portfolio: "Eggy Party, Identity V, Knives Out",
    marketShare: "9.7%",
    weeklyChange: "+0.3%",
    hiringMomentum: "Building",
    openRoles: 122,
  },
  {
    rank: 3,
    company: "Activision Blizzard King",
    headquarters: "Santa Monica, CA",
    portfolio: "Candy Crush, Call of Duty Mobile, Diablo Immortal",
    marketShare: "8.9%",
    weeklyChange: "+0.1%",
    hiringMomentum: "Selective",
    openRoles: 88,
  },
  {
    rank: 4,
    company: "Supercell",
    headquarters: "Helsinki, Finland",
    portfolio: "Brawl Stars, Clash of Clans, Clash Royale",
    marketShare: "7.4%",
    weeklyChange: "+0.4%",
    hiringMomentum: "Hiring",
    openRoles: 56,
  },
  {
    rank: 5,
    company: "Scopely",
    headquarters: "Culver City, CA",
    portfolio: "MONOPOLY GO!, Marvel Strike Force, Star Trek Fleet Command",
    marketShare: "6.8%",
    weeklyChange: "+0.5%",
    hiringMomentum: "Accelerating",
    openRoles: 172,
  },
  {
    rank: 6,
    company: "HoYoverse",
    headquarters: "Shanghai, China",
    portfolio: "Genshin Impact, Honkai: Star Rail, Zenless Zone Zero",
    marketShare: "5.6%",
    weeklyChange: "-0.2%",
    hiringMomentum: "Targeted",
    openRoles: 94,
  },
] as const

const hiringLeaders = [
  {
    company: "Scopely",
    newRoles: 162,
    openRoles: 412,
    focusAreas: ["Live ops", "Analytics", "Growth"],
    regions: ["US", "UK", "Canada"],
  },
  {
    company: "Tencent Games",
    newRoles: 148,
    openRoles: 392,
    focusAreas: ["Backend", "Monetization", "UA"],
    regions: ["China", "Singapore", "US"],
  },
  {
    company: "NetEase Games",
    newRoles: 120,
    openRoles: 285,
    focusAreas: ["Game design", "Live ops", "UX"],
    regions: ["China", "Japan", "US"],
  },
  {
    company: "Supercell",
    newRoles: 94,
    openRoles: 158,
    focusAreas: ["Engineering", "Player insights", "Art"],
    regions: ["Finland", "US"],
  },
  {
    company: "Playtika",
    newRoles: 86,
    openRoles: 190,
    focusAreas: ["Data science", "Product", "Marketing"],
    regions: ["Israel", "US", "EU"],
  },
] as const

const jobTrends = [
  {
    role: "Live ops producer",
    share: 12.8,
    postings: 386,
    growth: "+9% YoY",
    level: "Mid-Senior",
  },
  {
    role: "Gameplay engineer",
    share: 11.6,
    postings: 352,
    growth: "+6% YoY",
    level: "Senior",
  },
  {
    role: "User acquisition manager",
    share: 9.4,
    postings: 285,
    growth: "+7% YoY",
    level: "Mid-Senior",
  },
  {
    role: "Data analyst",
    share: 8.7,
    postings: 264,
    growth: "+5% YoY",
    level: "Mid",
  },
  {
    role: "Monetization product manager",
    share: 7.9,
    postings: 238,
    growth: "+8% YoY",
    level: "Senior",
  },
  {
    role: "Community manager",
    share: 6.8,
    postings: 205,
    growth: "+4% YoY",
    level: "Mid",
  },
] as const

const revenueHistory = [
  {
    period: "Q1 2024",
    revenue: 21.6,
    change: "+2.1%",
  },
  {
    period: "Q2 2024",
    revenue: 22.1,
    change: "+2.3%",
  },
  {
    period: "Q3 2024",
    revenue: 22.8,
    change: "+3.2%",
  },
  {
    period: "Q4 2024",
    revenue: 23.9,
    change: "+4.8%",
  },
  {
    period: "Q1 2025",
    revenue: 24.4,
    change: "+2.1%",
  },
  {
    period: "Q2 2025",
    revenue: 25.1,
    change: "+2.9%",
  },
  {
    period: "Q3 2025",
    revenue: 25.7,
    change: "+2.4%",
  },
  {
    period: "Q4 2025",
    revenue: 26.3,
    change: "+2.3%",
  },
] as const

const leadershipHighlights = [
  {
    format: "Podcast",
    title: "Scaling live ops for global audiences",
    leader: "Michelle Kramer",
    company: "Scopely",
    outlet: "GamesBeat Podcast",
    date: "Jan 12, 2026",
    link: "https://example.com/gamesbeat-live-ops",
  },
  {
    format: "Article",
    title: "Monetization strategy after privacy shifts",
    leader: "Elliot Kim",
    company: "NetEase Games",
    outlet: "Mobile Dev Memo",
    date: "Jan 10, 2026",
    link: "https://example.com/monetization-privacy-shifts",
  },
  {
    format: "Fireside Chat",
    title: "Building evergreen franchises in mobile",
    leader: "Sara Lindholm",
    company: "Supercell",
    outlet: "Games Industry Summit",
    date: "Jan 9, 2026",
    link: "https://example.com/evergreen-franchises",
  },
  {
    format: "Panel",
    title: "Retention playbooks for top grossing games",
    leader: "Andre Moreno",
    company: "Playtika",
    outlet: "Mobile Growth Forum",
    date: "Jan 8, 2026",
    link: "https://example.com/retention-playbooks",
  },
  {
    format: "Keynote",
    title: "Data-driven creative strategy at scale",
    leader: "Jane Park",
    company: "Tencent Games",
    outlet: "Ad Monetization Live",
    date: "Jan 7, 2026",
    link: "https://example.com/data-driven-creative",
  },
  {
    format: "Podcast",
    title: "Player insights and the next wave of cozy games",
    leader: "Miguel Alvarez",
    company: "HoYoverse",
    outlet: "Game Makers Radio",
    date: "Jan 6, 2026",
    link: "https://example.com/cozy-games-insights",
  },
] as const

const sources = [
  {
    name: "App store top grossing",
    cadence: "Weekly",
    coverage: "iOS and Android top 500 titles.",
  },
  {
    name: "Job postings pulse",
    cadence: "Daily",
    coverage: "48 job feeds across AAA and mid-tier studios.",
  },
  {
    name: "Earnings and investor calls",
    cadence: "Quarterly",
    coverage: "Public filings and transcript highlights.",
  },
  {
    name: "Leadership spotlight",
    cadence: "Weekly",
    coverage: "Podcasts, articles, fireside chats, panels.",
  },
] as const

const coverage = {
  studiosTracked: 520,
  jobFeeds: 48,
  regions: ["North America", "EMEA", "APAC", "LATAM"],
  signals: [
    "Grossing leaderboards and revenue estimates",
    "Weekly hiring velocity by studio and discipline",
    "Job title frequency and seniority mix",
    "Leadership appearances and speaking topics",
    "Live ops, monetization, and UA market signals",
  ],
}

export async function GET() {
  const now = new Date()
  const { weekOf, nextUpdate } = getWeekInfo(now)

  return NextResponse.json(
    {
      weekOf,
      lastUpdated: now.toISOString(),
      nextUpdate,
      headlineMetrics,
      leaders,
      hiringLeaders,
      jobTrends,
      revenueHistory,
      leadershipHighlights,
      sources,
      coverage,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  )
}
