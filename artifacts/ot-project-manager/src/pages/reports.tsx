import Layout from "@/components/layout/Layout";
import { getProjects } from "@/lib/storage";
import { formatINR, getStatusColor } from "@/lib/formatters";
import { useMemo } from "react";
import { BarChart3, TrendingUp, Receipt, Wallet, CheckCircle, Clock } from "lucide-react";
import { Link } from "wouter";

function StatCard({ label, value, icon: Icon, className }: { label: string; value: string; icon: React.ElementType; className?: string }) {
  return (
    <div className={`rounded-xl border bg-card p-5 shadow-sm ${className}`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const projects = getProjects();

  const stats = useMemo(() => {
    const totalRevenue = projects.reduce((s, p) => s + p.quotedAmount, 0);
    const totalExpenses = projects.reduce((s, p) => s + p.expenses.reduce((a, e) => a + e.amount, 0), 0);
    const totalActualCost = projects.reduce((s, p) => s + p.costItems.reduce((a, c) => a + c.totalActualCost, 0), 0);
    const totalDoctorPrice = projects.reduce((s, p) => s + p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0), 0);
    const totalProfit = totalDoctorPrice - totalActualCost;
    const avgMargin = totalDoctorPrice > 0 ? (totalProfit / totalDoctorPrice) * 100 : 0;
    const completedCount = projects.filter((p) => p.status === "Completed").length;
    const pendingPayments = projects.reduce((s, p) => {
      const received = p.payments.filter((pay) => pay.status === "Received").reduce((a, pay) => a + pay.amount, 0);
      return s + Math.max(0, p.quotedAmount - received);
    }, 0);

    const ranked = [...projects].map((p) => {
      const profit = p.costItems.reduce((a, c) => a + c.profit, 0);
      const doctorTotal = p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0);
      const margin = doctorTotal > 0 ? (profit / doctorTotal) * 100 : 0;
      return { ...p, computedProfit: profit, computedMargin: margin };
    }).sort((a, b) => b.computedProfit - a.computedProfit);

    return { totalRevenue, totalExpenses, totalProfit, avgMargin, completedCount, pendingPayments, ranked };
  }, [projects]);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Financial summary across all projects</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard label="Total Revenue" value={formatINR(stats.totalRevenue)} icon={Wallet} />
          <StatCard label="Total Expenses" value={formatINR(stats.totalExpenses)} icon={Receipt} />
          <StatCard label="Total Profit" value={formatINR(stats.totalProfit)} icon={TrendingUp} />
          <StatCard label="Average Margin" value={`${stats.avgMargin.toFixed(1)}%`} icon={BarChart3} />
          <StatCard label="Completed" value={`${stats.completedCount} projects`} icon={CheckCircle} />
          <StatCard label="Pending Payments" value={formatINR(stats.pendingPayments)} icon={Clock} />
        </div>

        <div className="rounded-xl border bg-card shadow-sm">
          <div className="px-5 py-4 border-b">
            <h2 className="font-semibold text-foreground">Projects Ranked by Profit</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">#</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Project</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">Type</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Quoted</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Profit</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Margin</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.ranked.map((p, i) => (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="px-5 py-3 text-muted-foreground font-mono text-xs">#{i + 1}</td>
                    <td className="px-4 py-3">
                      <Link href={`/projects/${p.id}`} className="font-medium text-foreground hover:text-primary">{p.name}</Link>
                      <p className="text-xs text-muted-foreground">{p.doctor} · {p.city}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-xs text-muted-foreground">{p.type}</td>
                    <td className="px-4 py-3 text-right font-medium text-xs">{formatINR(p.quotedAmount)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-semibold text-xs ${p.computedProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatINR(p.computedProfit)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`text-xs font-semibold ${p.computedMargin >= 20 ? "text-green-600" : p.computedMargin >= 10 ? "text-yellow-600" : "text-red-600"}`}>
                        {p.computedMargin.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {projects.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-8 text-center text-muted-foreground text-sm">No projects yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
