"use client"

import { ArrowDownRight, ArrowUpRight, RefreshCcw } from "lucide-react"
import { useCallback, useEffect, useMemo, useState } from "react"

type TrendDirection = "up" | "down" | "flat"

interface HeadlineMetric {
  label: string
  value: string
  change: string
  trend: TrendDirection
  context: string
}

interface IndustryLeader {
  rank: number
  company: string
  headquarters: string
  portfolio: string
  marketShare: string
  weeklyChange: string
  hiringMomentum: string
  openRoles: number
}

interface HiringLeader {
  company: string
  newRoles: number
  openRoles: number
  focusAreas: string[]
  regions: string[]
}

interface JobTrend {
  role: string
  share: number
  postings: number
  growth: string
  level: string
}

interface RevenueEntry {
  period: string
  revenue: number
  change: string
}

interface LeadershipHighlight {
  format: string
  title: string
  leader: string
  company: string
  outlet: string
  date: string
  link: string
}

interface DataSource {
  name: string
  cadence: string
  coverage: string
}

interface CoverageSummary {
  studiosTracked: number
  jobFeeds: number
  regions: string[]
  signals: string[]
}

interface DashboardData {
  weekOf: string
  lastUpdated: string
  nextUpdate: string
  headlineMetrics: HeadlineMetric[]
  leaders: IndustryLeader[]
  hiringLeaders: HiringLeader[]
  jobTrends: JobTrend[]
  revenueHistory: RevenueEntry[]
  leadershipHighlights: LeadershipHighlight[]
  sources: DataSource[]
  coverage: CoverageSummary
}

const trendStyles: Record<TrendDirection, string> = {
  up: "text-emerald-600",
  down: "text-rose-600",
  flat: "text-slate-500",
}

const eventStyles: Record<string, string> = {
  Podcast: "bg-indigo-100 text-indigo-700",
  Article: "bg-amber-100 text-amber-700",
  "Fireside Chat": "bg-emerald-100 text-emerald-700",
  Panel: "bg-slate-100 text-slate-700",
  Keynote: "bg-fuchsia-100 text-fuchsia-700",
}

const formatDateTime = (iso: string) => {
  const date = new Date(iso)
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date)
}

const formatNumber = (value: number) => new Intl.NumberFormat("en-US").format(value)

const getPercent = (value: number, max: number) => {
  if (!max) {
    return 0
  }
  return Math.round((value / max) * 100)
}

const TrendBadge = ({ trend }: { trend: TrendDirection }) => {
  if (trend === "up") {
    return <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
  }
  if (trend === "down") {
    return <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
  }
  return null
}

const MetricCard = ({ metric }: { metric: HeadlineMetric }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{metric.label}</p>
    <div className="mt-3 flex items-center justify-between">
      <p className="text-2xl font-semibold text-slate-900">{metric.value}</p>
      <div className={`flex items-center gap-1 text-sm font-semibold ${trendStyles[metric.trend]}`}>
        <TrendBadge trend={metric.trend} />
        <span>{metric.change}</span>
      </div>
    </div>
    <p className="mt-2 text-xs text-slate-500">{metric.context}</p>
  </div>
)

export default function MobileGamingDashboardClient() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboardData = useCallback(async (isManualRefresh = false) => {
    try {
      setError(null)
      if (isManualRefresh) {
        setIsRefreshing(true)
      } else {
        setIsLoading(true)
      }
      const response = await fetch("/mobile-gaming-industry-dashboard/data", {
        cache: "no-store",
      })
      if (!response.ok) {
        throw new Error("Unable to load live mobile gaming data.")
      }
      const payload = (await response.json()) as DashboardData
      setData(payload)
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : "Unable to load live mobile gaming data."
      setError(message)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  const maxHiring = useMemo(() => {
    if (!data) {
      return 0
    }
    return Math.max(...data.hiringLeaders.map((leader) => leader.newRoles))
  }, [data])

  const maxRevenue = useMemo(() => {
    if (!data) {
      return 0
    }
    return Math.max(...data.revenueHistory.map((entry) => entry.revenue))
  }, [data])

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-forest-900 via-forest-800 to-forest-700 text-white">
        <div className="container px-4 py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-100">
                Mobile gaming industry dashboard
              </p>
              <h1 className="text-3xl font-semibold leading-tight md:text-5xl">
                Live weekly performance signals for mobile gaming
              </h1>
              <p className="text-base text-forest-100 md:text-lg">
                Track revenue momentum, hiring leaders, common roles, and leadership visibility across the mobile games
                ecosystem.
              </p>
            </div>
            <div className="w-full max-w-sm space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wide text-forest-100">Weekly update</p>
                <p className="text-lg font-semibold text-white">{data ? `Week of ${data.weekOf}` : "Loading week"}</p>
              </div>
              <div className="text-xs text-forest-200">
                <p>Last updated {data ? formatDateTime(data.lastUpdated) : "Loading timestamp"}</p>
                <p>Next refresh {data ? data.nextUpdate : "Loading schedule"}</p>
              </div>
              <button
                type="button"
                onClick={() => fetchDashboardData(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-forest-900 transition hover:bg-forest-50"
                disabled={isRefreshing}
              >
                <RefreshCcw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} aria-hidden="true" />
                {isRefreshing ? "Refreshing live data" : "Refresh live data"}
              </button>
            </div>
          </div>
          {error ? (
            <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              <p>{error}</p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-10">
        <div className="container px-4">
          {isLoading && !data ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`metric-skeleton-${index}`}
                  className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {data?.headlineMetrics.map((metric) => (
                <MetricCard key={metric.label} metric={metric} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-6">
        <div className="container px-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-slate-900">Industry leaders updated weekly</h2>
            <p className="text-sm text-slate-500">
              Revenue share and hiring momentum for the most influential mobile gaming publishers and studios.
            </p>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {data?.leaders.map((leader) => (
              <div key={leader.company} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-700">
                      #{leader.rank}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{leader.company}</p>
                      <p className="text-xs text-slate-500">{leader.headquarters}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm font-semibold text-forest-700">{leader.marketShare} share</div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{leader.portfolio}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-500">
                  <div>
                    <p className="font-semibold text-slate-900">{leader.weeklyChange}</p>
                    <p>Weekly shift</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{formatNumber(leader.openRoles)}</p>
                    <p>Open roles</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{leader.hiringMomentum}</p>
                    <p>Hiring momentum</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container px-4">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Hiring leaders this week</h2>
                  <p className="text-sm text-slate-500">Studios with the fastest hiring velocity right now.</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {data?.hiringLeaders.map((leader) => {
                  const percent = getPercent(leader.newRoles, maxHiring)
                  return (
                    <div key={leader.company} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{leader.company}</p>
                          <p className="text-xs text-slate-500">{leader.focusAreas.join(", ")}</p>
                        </div>
                        <div className="text-sm font-semibold text-slate-900">
                          {formatNumber(leader.newRoles)} new roles
                        </div>
                      </div>
                      <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
                        <div
                          className="h-2 rounded-full bg-forest-600"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                        <span>{formatNumber(leader.openRoles)} total open roles</span>
                        <span>Regions: {leader.regions.join(", ")}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Most common roles</h2>
              <p className="text-sm text-slate-500">Top job families across mobile gaming postings.</p>
              <div className="mt-6 space-y-4">
                {data?.jobTrends.map((job) => (
                  <div key={job.role} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{job.role}</p>
                        <p className="text-xs text-slate-500">{job.level}</p>
                      </div>
                      <div className="text-sm font-semibold text-forest-700">{job.share}%</div>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
                      <div
                        className="h-2 rounded-full bg-forest-500"
                        style={{ width: `${job.share}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                      <span>{formatNumber(job.postings)} postings</span>
                      <span>{job.growth}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container px-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Previous revenue performance</h2>
                <p className="text-sm text-slate-500">Quarterly revenue in USD billions (last 8 quarters).</p>
              </div>
              <div className="text-xs text-slate-400">Based on aggregated grossing estimates.</div>
            </div>
            <div className="mt-6 space-y-3">
              {data?.revenueHistory.map((entry) => {
                const percent = getPercent(entry.revenue, maxRevenue)
                return (
                  <div key={entry.period} className="grid grid-cols-[80px_1fr_80px] items-center gap-3 text-sm">
                    <span className="text-xs font-semibold text-slate-500">{entry.period}</span>
                    <div className="h-3 w-full rounded-full bg-slate-100">
                      <div
                        className="h-3 rounded-full bg-forest-600"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="text-right text-sm font-semibold text-slate-900">
                      ${entry.revenue.toFixed(1)}B
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 grid gap-3 text-xs text-slate-500 md:grid-cols-4">
              {data?.revenueHistory.map((entry) => (
                <div key={`${entry.period}-change`} className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="font-semibold text-slate-900">{entry.change}</p>
                  <p>{entry.period} QoQ</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container px-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-slate-900">Where leadership is speaking</h2>
            <p className="text-sm text-slate-500">
              A weekly scan of podcasts, articles, fireside chats, and panels featuring mobile gaming leaders.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.leadershipHighlights.map((highlight) => (
              <div key={highlight.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                    eventStyles[highlight.format] || "bg-slate-100 text-slate-700"
                  }`}
                >
                  {highlight.format}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">{highlight.title}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  {highlight.leader}, {highlight.company}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {highlight.outlet} · {highlight.date}
                </p>
                <a
                  href={highlight.link}
                  className="mt-4 inline-flex text-sm font-semibold text-forest-700 hover:text-forest-900"
                  target="_blank"
                  rel="noreferrer"
                >
                  View coverage
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container px-4">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-forest-100 bg-forest-50 p-6">
              <h2 className="text-xl font-semibold text-forest-900">Coverage and data sources</h2>
              <p className="mt-2 text-sm text-forest-700">
                Live data combines store performance, job boards, earnings transcripts, and leadership appearances.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {data?.sources.map((source) => (
                  <div key={source.name} className="rounded-xl border border-forest-100 bg-white p-4">
                    <p className="text-sm font-semibold text-forest-900">{source.name}</p>
                    <p className="mt-1 text-xs text-forest-700">Cadence: {source.cadence}</p>
                    <p className="mt-1 text-xs text-forest-700">{source.coverage}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Data coverage snapshot</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-600">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-2xl font-semibold text-slate-900">
                    {data ? formatNumber(data.coverage.studiosTracked) : "--"}
                  </p>
                  <p className="text-xs text-slate-500">Studios monitored weekly</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-2xl font-semibold text-slate-900">
                    {data ? formatNumber(data.coverage.jobFeeds) : "--"}
                  </p>
                  <p className="text-xs text-slate-500">Job feeds monitored daily</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">Tracked regions</p>
                  <p className="mt-2 text-xs text-slate-500">{data?.coverage.regions.join(", ")}</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Signals included</p>
                <ul className="mt-2 space-y-2 text-xs text-slate-600">
                  {data?.coverage.signals.map((signal) => (
                    <li key={signal} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-forest-600" />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
