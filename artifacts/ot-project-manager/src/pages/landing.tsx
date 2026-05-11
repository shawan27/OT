import { Link, useLocation } from "wouter";
import {
  BarChart3,
  Building2,
  ClipboardList,
  IndianRupee,
  LayoutDashboard,
  ShieldCheck,
  ArrowRight,
  CreditCard,
  Receipt,
  Stethoscope,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const features = [
  { icon: LayoutDashboard, title: "Project Management", text: "Track every OT and hospital setup project with status, milestones, and team visibility." },
  { icon: IndianRupee, title: "Cost Calculator", text: "Enter actual item costs and margins. See doctor prices and total project value instantly." },
  { icon: Stethoscope, title: "Suggest Doctor Quote", text: "Calculate a safe, profitable quote for doctors with risk buffer and GST baked in." },
  { icon: CreditCard, title: "Payment Tracking", text: "Log every payment received. Track pending amounts and collection progress visually." },
  { icon: Receipt, title: "Expense Tracking", text: "Record site expenses. Get alerts when spending approaches or exceeds your budget." },
  { icon: BarChart3, title: "Profit Reports", text: "See margin health per project. Color-coded indicators keep your profits front and centre." },
  { icon: ClipboardList, title: "Quotation Preview", text: "Generate a clean doctor-facing quote that hides your internal costs. Print-ready." },
];

const previewStats: Array<[string, string, LucideIcon]> = [
  ["Active Projects", "4", TrendingUp],
  ["Total Quoted", "₹1.6 Cr", IndianRupee],
  ["Payments Received", "₹78 L", CheckCircle2],
  ["Avg. Profit Margin", "22.4%", Star],
];

export default function LandingPage() {
  const [, setLocation] = useLocation();

  function handleViewDemo() {
    const { setAuth } = require("@/lib/storage");
    setLocation("/dashboard");
  }

  return (
    <div className="min-h-screen" style={{ background: "hsl(222 47% 8%)", color: "hsl(210 40% 98%)" }}>

      {/* Navbar */}
      <header style={{ borderBottom: "1px solid hsl(222 47% 14%)", background: "hsl(222 47% 8% / 0.9)", backdropFilter: "blur(20px)" }}
        className="sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "hsl(173 80% 40% / 0.15)", border: "1px solid hsl(173 80% 40% / 0.3)" }}>
              <Building2 className="h-5 w-5" style={{ color: "hsl(173 80% 40%)" }} />
            </div>
            <div>
              <div className="font-bold text-sm leading-tight" style={{ color: "hsl(210 40% 98%)" }}>OT Project Manager</div>
              <div className="text-xs" style={{ color: "hsl(215 20% 50%)" }}>Hospital Infrastructure Suite</div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex text-sm" style={{ color: "hsl(215 20% 60%)" }}>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#quote" className="hover:text-white transition-colors">Suggest Quote</a>
            <a href="#preview" className="hover:text-white transition-colors">Preview</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/login">
              <button className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:text-white" style={{ color: "hsl(215 20% 65%)", background: "transparent" }}>
                Login
              </button>
            </Link>
            <Link href="/signup">
              <button className="px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5" style={{ background: "hsl(173 80% 40%)", color: "hsl(222 47% 8%)" }}>
                Sign Up <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 80% 60% at 50% -20%, hsl(173 80% 40% / 0.12) 0%, transparent 60%)"
          }} />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-64" style={{ background: "linear-gradient(to bottom, hsl(173 80% 40% / 0.4), transparent)" }} />

          <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 lg:px-8 lg:pt-28 lg:pb-24">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              {/* Left */}
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase" style={{ background: "hsl(173 80% 40% / 0.1)", border: "1px solid hsl(173 80% 40% / 0.2)", color: "hsl(173 80% 55%)" }}>
                  <Sparkles className="h-3.5 w-3.5" /> Built for OT Contractors
                </div>

                <div className="space-y-5">
                  <h1 className="text-5xl font-bold tracking-tight leading-[1.1] lg:text-6xl" style={{ color: "hsl(210 40% 98%)" }}>
                    Manage OT Projects,{" "}
                    <span style={{ color: "hsl(173 80% 45%)" }}>Costs &amp; Profits</span>{" "}
                    in One Place
                  </h1>
                  <p className="text-lg leading-relaxed max-w-xl" style={{ color: "hsl(215 20% 60%)" }}>
                    A smart costing, quotation, payment, and profit dashboard for OT and hospital infrastructure contractors.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href="/signup">
                    <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90" style={{ background: "hsl(173 80% 40%)", color: "hsl(222 47% 8%)" }}>
                      Get Started Free <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                  <Link href="/login">
                    <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all" style={{ background: "hsl(222 47% 14%)", border: "1px solid hsl(222 47% 20%)", color: "hsl(210 40% 90%)" }}>
                      View Demo
                    </button>
                  </Link>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  {[["4+", "Demo projects"], ["INR", "Currency"], ["No signup\nrequired", "View demo"]].map(([val, label]) => (
                    <div key={val} className="text-center">
                      <div className="text-xl font-bold" style={{ color: "hsl(173 80% 45%)" }}>{val}</div>
                      <div className="text-xs mt-0.5 whitespace-pre-line" style={{ color: "hsl(215 20% 50%)" }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — Dashboard mockup */}
              <div className="relative">
                <div className="absolute -inset-8 rounded-3xl" style={{ background: "radial-gradient(ellipse at center, hsl(173 80% 40% / 0.08) 0%, transparent 70%)" }} />
                <div className="relative rounded-2xl overflow-hidden" style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(222 47% 18%)", boxShadow: "0 32px 80px hsl(222 47% 4% / 0.8)" }}>
                  {/* Fake browser bar */}
                  <div className="flex items-center gap-2 px-4 py-3" style={{ background: "hsl(222 47% 9%)", borderBottom: "1px solid hsl(222 47% 15%)" }}>
                    <div className="flex gap-1.5">
                      {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
                    </div>
                    <div className="flex-1 mx-4 rounded-md px-3 py-1 text-xs text-center" style={{ background: "hsl(222 47% 13%)", color: "hsl(215 20% 45%)" }}>
                      otpm.app/dashboard
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    {/* Project header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-medium mb-0.5" style={{ color: "hsl(215 20% 50%)" }}>Active Project</div>
                        <div className="font-bold" style={{ color: "hsl(210 40% 95%)" }}>City Care Hospital OT Setup</div>
                      </div>
                      <div className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "hsl(173 80% 40% / 0.12)", color: "hsl(173 80% 55%)", border: "1px solid hsl(173 80% 40% / 0.2)" }}>
                        ✓ Healthy Margin
                      </div>
                    </div>

                    {/* Stat cards */}
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        ["Quoted Value", "₹42,00,000", "hsl(173 80% 55%)"],
                        ["Received", "₹21,00,000", "hsl(142 76% 55%)"],
                        ["Pending", "₹21,00,000", "hsl(38 92% 55%)"],
                        ["Est. Profit", "₹6,71,000", "hsl(173 80% 55%)"],
                      ].map(([label, value, color]) => (
                        <div key={label} className="rounded-xl p-3" style={{ background: "hsl(222 47% 14%)", border: "1px solid hsl(222 47% 19%)" }}>
                          <div className="text-xs mb-1" style={{ color: "hsl(215 20% 50%)" }}>{label}</div>
                          <div className="font-bold text-sm" style={{ color }}>{value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Payment progress */}
                    <div className="rounded-xl p-4" style={{ background: "hsl(222 47% 14%)", border: "1px solid hsl(222 47% 19%)" }}>
                      <div className="flex items-center justify-between text-sm mb-3">
                        <span style={{ color: "hsl(210 40% 85%)" }}>Payment Progress</span>
                        <span className="font-semibold" style={{ color: "hsl(173 80% 55%)" }}>50%</span>
                      </div>
                      <div className="h-2 rounded-full" style={{ background: "hsl(222 47% 19%)" }}>
                        <div className="h-2 w-1/2 rounded-full" style={{ background: "linear-gradient(to right, hsl(173 80% 40%), hsl(173 80% 55%))" }} />
                      </div>
                    </div>

                    {/* Cost items preview */}
                    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid hsl(222 47% 19%)" }}>
                      <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "hsl(222 47% 13%)", borderBottom: "1px solid hsl(222 47% 19%)" }}>
                        <span className="text-xs font-medium" style={{ color: "hsl(215 20% 55%)" }}>Cost Items</span>
                        <span className="text-xs" style={{ color: "hsl(173 80% 50%)" }}>4 items</span>
                      </div>
                      {[
                        ["OT Table", "₹4,20,000", "22%"],
                        ["Anesthesia Machine", "₹8,50,000", "18%"],
                        ["Surgical Lights", "₹3,10,000", "25%"],
                      ].map(([name, price, margin]) => (
                        <div key={name} className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: "1px solid hsl(222 47% 16%)" }}>
                          <span className="text-xs" style={{ color: "hsl(210 40% 85%)" }}>{name}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium" style={{ color: "hsl(210 40% 95%)" }}>{price}</span>
                            <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "hsl(142 76% 40% / 0.15)", color: "hsl(142 76% 55%)" }}>{margin}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature cards */}
        <section id="features" style={{ borderTop: "1px solid hsl(222 47% 14%)" }}>
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "hsl(173 80% 45%)" }}>Features</div>
              <h2 className="text-3xl font-bold lg:text-4xl" style={{ color: "hsl(210 40% 98%)" }}>Everything you need to run profitable OT projects</h2>
              <p className="mt-3 text-lg" style={{ color: "hsl(215 20% 55%)" }}>Built for speed, accuracy, and contractor-specific workflows.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-2xl p-5 group transition-all hover:-translate-y-0.5" style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(222 47% 16%)", boxShadow: "0 1px 3px hsl(222 47% 4% / 0.4)" }}>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: "hsl(173 80% 40% / 0.1)", border: "1px solid hsl(173 80% 40% / 0.15)" }}>
                      <Icon className="h-5 w-5" style={{ color: "hsl(173 80% 50%)" }} />
                    </div>
                    <div className="font-semibold mb-2" style={{ color: "hsl(210 40% 95%)" }}>{feature.title}</div>
                    <p className="text-sm leading-relaxed" style={{ color: "hsl(215 20% 55%)" }}>{feature.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Suggest Doctor Quote highlight */}
        <section id="quote" style={{ borderTop: "1px solid hsl(222 47% 14%)", background: "hsl(222 47% 10%)" }}>
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6">
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: "hsl(173 80% 45%)" }}>Smart Pricing Tool</div>
                <h2 className="text-3xl font-bold lg:text-4xl" style={{ color: "hsl(210 40% 98%)" }}>
                  Suggest Doctor Quote — price with confidence
                </h2>
                <p className="text-lg" style={{ color: "hsl(215 20% 58%)" }}>
                  Stop guessing your doctor quotes. Enter your actual cost, desired margin, risk buffer, and GST — the app gives you a safe, profitable quote instantly.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Actual cost + desired margin", "Know exactly where your profit comes from"],
                    ["Risk buffer for scope changes", "Protect yourself from unexpected overruns"],
                    ["GST built into final quote", "No manual calculations required"],
                    ["Minimum safe quote alert", "Never quote below break-even again"],
                  ].map(([title, sub]) => (
                    <div key={title} className="flex gap-3 rounded-xl p-3.5" style={{ background: "hsl(222 47% 13%)", border: "1px solid hsl(222 47% 18%)" }}>
                      <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: "hsl(173 80% 45%)" }} />
                      <div>
                        <div className="text-sm font-medium" style={{ color: "hsl(210 40% 92%)" }}>{title}</div>
                        <div className="text-xs mt-0.5" style={{ color: "hsl(215 20% 50%)" }}>{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden" style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(222 47% 18%)", boxShadow: "0 20px 60px hsl(222 47% 4% / 0.6)" }}>
                <div className="px-5 py-4" style={{ borderBottom: "1px solid hsl(222 47% 16%)" }}>
                  <div className="font-semibold" style={{ color: "hsl(210 40% 95%)" }}>Suggest Doctor Quote</div>
                  <div className="text-xs mt-0.5" style={{ color: "hsl(215 20% 50%)" }}>OT Equipment Package — Apollo Hospitals</div>
                </div>
                <div className="p-5 space-y-2">
                  {[
                    ["Actual Project Cost", "₹28,40,000", false],
                    ["Desired Margin", "25%", false],
                    ["Risk Buffer", "5%", false],
                    ["GST Rate", "18%", false],
                    ["Base Quote (before GST)", "₹31,26,000", false],
                    ["GST Amount", "₹5,62,680", false],
                  ].map(([label, value, highlight]) => (
                    <div key={label as string} className="flex items-center justify-between rounded-xl px-4 py-3" style={{ background: highlight ? "hsl(173 80% 40% / 0.08)" : "hsl(222 47% 14%)", border: `1px solid ${highlight ? "hsl(173 80% 40% / 0.2)" : "hsl(222 47% 18%)"}` }}>
                      <span className="text-sm" style={{ color: "hsl(215 20% 58%)" }}>{label}</span>
                      <span className="font-semibold text-sm" style={{ color: "hsl(210 40% 92%)" }}>{value}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-xl px-4 py-4 mt-3" style={{ background: "hsl(173 80% 40% / 0.12)", border: "1px solid hsl(173 80% 40% / 0.3)" }}>
                    <div>
                      <div className="text-xs font-medium mb-0.5" style={{ color: "hsl(173 80% 55%)" }}>Suggested Doctor Quote</div>
                      <div className="text-xs" style={{ color: "hsl(215 20% 50%)" }}>Including GST, margin &amp; risk buffer</div>
                    </div>
                    <span className="text-xl font-bold" style={{ color: "hsl(173 80% 55%)" }}>₹36,88,680</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard preview */}
        <section id="preview" style={{ borderTop: "1px solid hsl(222 47% 14%)" }}>
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "hsl(173 80% 45%)" }}>Dashboard Overview</div>
              <h2 className="text-3xl font-bold lg:text-4xl" style={{ color: "hsl(210 40% 98%)" }}>
                Your entire portfolio, one screen
              </h2>
              <p className="mt-3 text-lg max-w-2xl mx-auto" style={{ color: "hsl(215 20% 55%)" }}>
                4 demo projects preloaded — see real data, real margin calculations, and live payment status from the moment you sign in.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden" style={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 16%)", boxShadow: "0 32px 80px hsl(222 47% 4% / 0.6)" }}>
              {/* Stat bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: "hsl(222 47% 16%)", borderBottom: "1px solid hsl(222 47% 16%)" }}>
                {previewStats.map(([label, value, Icon]) => (
                  <div key={label} className="flex items-center gap-3 px-5 py-4" style={{ background: "hsl(222 47% 11%)" }}>
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg" style={{ background: "hsl(173 80% 40% / 0.1)" }}>
                      <Icon className="h-4 w-4" style={{ color: "hsl(173 80% 50%)" }} />
                    </div>
                    <div>
                      <div className="text-xs" style={{ color: "hsl(215 20% 50%)" }}>{label}</div>
                      <div className="font-bold" style={{ color: "hsl(210 40% 95%)" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Projects table preview */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: "1px solid hsl(222 47% 16%)" }}>
                      {["Project", "Hospital", "Quoted", "Received", "Margin", "Status"].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-medium uppercase tracking-wide" style={{ color: "hsl(215 20% 45%)" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Apollo OT Renovation", "Apollo Hospitals, Chennai", "₹42,00,000", "₹21,00,000", "24%", "In Progress", "hsl(38 92% 55%)"],
                      ["AIIMS ICU Setup", "AIIMS Delhi", "₹68,00,000", "₹34,00,000", "19%", "Planning", "hsl(215 80% 60%)"],
                      ["Fortis Laminar Flow", "Fortis Bangalore", "₹28,50,000", "₹28,50,000", "22%", "Completed", "hsl(142 76% 50%)"],
                      ["Max OT Equipment", "Max Healthcare, Mumbai", "₹35,00,000", "₹0", "26%", "Payment Pending", "hsl(0 84% 60%)"],
                    ].map(([name, hospital, quoted, received, margin, status, statusColor]) => (
                      <tr key={name as string} style={{ borderBottom: "1px solid hsl(222 47% 14%)" }}>
                        <td className="px-5 py-3.5 font-medium" style={{ color: "hsl(210 40% 92%)" }}>{name}</td>
                        <td className="px-5 py-3.5" style={{ color: "hsl(215 20% 55%)" }}>{hospital}</td>
                        <td className="px-5 py-3.5 font-medium" style={{ color: "hsl(210 40% 92%)" }}>{quoted}</td>
                        <td className="px-5 py-3.5" style={{ color: "hsl(142 76% 55%)" }}>{received}</td>
                        <td className="px-5 py-3.5">
                          <span className="font-semibold" style={{ color: "hsl(173 80% 55%)" }}>{margin}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: `${statusColor}18`, color: statusColor as string, border: `1px solid ${statusColor}30` }}>{status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section style={{ borderTop: "1px solid hsl(222 47% 14%)" }}>
          <div className="mx-auto max-w-4xl px-5 py-20 text-center lg:px-8">
            <div className="rounded-3xl px-8 py-14 relative overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(222 47% 13%) 0%, hsl(222 47% 10%) 100%)", border: "1px solid hsl(222 47% 20%)", boxShadow: "0 32px 80px hsl(222 47% 4% / 0.5)" }}>
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, hsl(173 80% 40% / 0.1) 0%, transparent 70%)" }} />
              <div className="relative space-y-6">
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: "hsl(173 80% 45%)" }}>Get Started Today</div>
                <h2 className="text-4xl font-bold lg:text-5xl" style={{ color: "hsl(210 40% 98%)" }}>
                  Start managing your OT projects smarter
                </h2>
                <p className="text-lg max-w-2xl mx-auto" style={{ color: "hsl(215 20% 58%)" }}>
                  Every project, quote, cost item, payment, and profit line — organized in one premium dashboard built for OT contractors.
                </p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/signup">
                    <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all hover:opacity-90" style={{ background: "hsl(173 80% 40%)", color: "hsl(222 47% 8%)" }}>
                      Get Started Free <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                  <Link href="/login">
                    <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all" style={{ background: "hsl(222 47% 16%)", border: "1px solid hsl(222 47% 22%)", color: "hsl(210 40% 88%)" }}>
                      View Demo Dashboard
                    </button>
                  </Link>
                </div>
                <p className="text-sm" style={{ color: "hsl(215 20% 40%)" }}>No payment required · Demo account included · 4 sample projects</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid hsl(222 47% 14%)" }}>
          <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: "hsl(173 80% 40% / 0.1)" }}>
                <Building2 className="h-3.5 w-3.5" style={{ color: "hsl(173 80% 50%)" }} />
              </div>
              <span className="text-sm font-medium" style={{ color: "hsl(215 20% 50%)" }}>OT Project Manager</span>
            </div>
            <p className="text-xs" style={{ color: "hsl(215 20% 35%)" }}>Built for hospital OT infrastructure contractors · INR · localStorage</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
