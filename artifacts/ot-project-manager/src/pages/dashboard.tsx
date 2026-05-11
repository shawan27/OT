import { Link } from "wouter";
import { useMemo } from "react";
import {
  FolderKanban, TrendingUp, Wallet, Clock, Receipt, BarChart3, PlusCircle, ArrowRight,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { getProjects } from "@/lib/storage";
import { formatINR, getStatusColor, getProfitBgColor } from "@/lib/formatters";
import { Button } from "@/components/ui/button";

function StatCard({
  label, value, icon: Icon, color, sub,
}: { label: string; value: string; icon: React.ElementType; color: string; sub?: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-5 shadow-sm">
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-10 ${color}`} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold mt-1 text-foreground">{value}</p>
          {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color} bg-opacity-15`}>
          <Icon className="h-5 w-5 text-foreground/70" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const projects = getProjects();

  const stats = useMemo(() => {
    const active = projects.filter((p) => p.status === "In Progress" || p.status === "Planning").length;
    const totalQuoted = projects.reduce((s, p) => s + p.quotedAmount, 0);
    const totalReceived = projects.reduce((s, p) => s + p.payments.filter(pay => pay.status === "Received").reduce((a, pay) => a + pay.amount, 0), 0);
    const totalPending = projects.reduce((s, p) => {
      const received = p.payments.filter(pay => pay.status === "Received").reduce((a, pay) => a + pay.amount, 0);
      return s + Math.max(0, p.quotedAmount - received);
    }, 0);
    const totalExpenses = projects.reduce((s, p) => s + p.expenses.reduce((a, e) => a + e.amount, 0), 0);
    const totalActualCost = projects.reduce((s, p) => s + p.costItems.reduce((a, c) => a + c.totalActualCost, 0), 0);
    const totalDoctorPrice = projects.reduce((s, p) => s + p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0), 0);
    const estimatedProfit = totalDoctorPrice - totalActualCost;
    const avgMargin = totalDoctorPrice > 0 ? (estimatedProfit / totalDoctorPrice) * 100 : 0;

    return { active, totalQuoted, totalReceived, totalPending, totalExpenses, estimatedProfit, avgMargin };
  }, [projects]);

  const recentProjects = projects.slice(0, 5);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Overview of all your OT projects</p>
          </div>
          <Link href="/projects">
            <Button data-testid="btn-add-project-dashboard" className="gap-2">
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">New Project</span>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <StatCard label="Active Projects" value={String(stats.active)} icon={FolderKanban} color="bg-blue-500" sub={`of ${projects.length} total`} />
          <StatCard label="Total Quoted" value={formatINR(stats.totalQuoted)} icon={Wallet} color="bg-primary" />
          <StatCard label="Received" value={formatINR(stats.totalReceived)} icon={TrendingUp} color="bg-green-500" />
          <StatCard label="Pending" value={formatINR(stats.totalPending)} icon={Clock} color="bg-orange-500" />
          <StatCard label="Total Expenses" value={formatINR(stats.totalExpenses)} icon={Receipt} color="bg-red-500" />
          <StatCard label="Est. Profit" value={formatINR(stats.estimatedProfit)} icon={TrendingUp} color="bg-emerald-500" />
          <StatCard label="Avg. Margin" value={`${stats.avgMargin.toFixed(1)}%`} icon={BarChart3} color="bg-violet-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl border bg-card shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h2 className="font-semibold text-foreground">Recent Projects</h2>
              <Link href="/projects" className="text-xs text-primary flex items-center gap-1 hover:underline">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">Project</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">Type</th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Quoted</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.map((p) => {
                    const profit = p.costItems.reduce((a, c) => a + c.profit, 0);
                    const doctorTotal = p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0);
                    const margin = doctorTotal > 0 ? (profit / doctorTotal) * 100 : 0;
                    return (
                      <tr key={p.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                        <td className="px-5 py-3">
                          <Link href={`/projects/${p.id}`} className="font-medium text-foreground hover:text-primary">{p.name}</Link>
                          <p className="text-xs text-muted-foreground">{p.hospital}</p>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-xs text-muted-foreground">{p.type}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-medium text-foreground text-xs">{formatINR(p.quotedAmount)}</span>
                          <p className={`text-xs ${margin >= 20 ? "text-green-600" : margin >= 10 ? "text-yellow-600" : "text-red-600"}`}>
                            {margin.toFixed(1)}% margin
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(p.status)}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-5 py-8 text-center text-muted-foreground text-sm">
                        No projects yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border bg-card shadow-sm">
            <div className="px-5 py-4 border-b">
              <h2 className="font-semibold text-foreground">Profit Overview</h2>
            </div>
            <div className="p-4 space-y-3">
              {projects.map((p) => {
                const profit = p.costItems.reduce((a, c) => a + c.profit, 0);
                const doctorTotal = p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0);
                const margin = doctorTotal > 0 ? (profit / doctorTotal) * 100 : 0;
                return (
                  <Link href={`/projects/${p.id}`} key={p.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.city}</p>
                    </div>
                    <span className={`ml-3 text-xs font-semibold px-2 py-0.5 rounded-full ${getProfitBgColor(margin)}`}>
                      {margin.toFixed(1)}%
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
