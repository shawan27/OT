import { useParams, useLocation, Link } from "wouter";
import { useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { getProject, upsertProject, generateId, getSettings } from "@/lib/storage";
import { Project, CostItem, Payment, Expense } from "@/lib/demo-data";
import { formatINR, getStatusColor, getProfitColor } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, FileText, PlusCircle, Edit2, Trash2, Sparkles, AlertTriangle, CheckCircle, Eye,
} from "lucide-react";

const CATEGORIES = ["Wall Panels", "Flooring", "OT Light", "HVAC", "Electrical", "Labour", "Door", "Glass", "Medical Equipment", "Transport", "Installation", "Miscellaneous"];
const PAYMENT_MODES = ["Cash", "UPI", "Bank Transfer", "Cheque", "Other"] as const;
const PAYMENT_STATUSES = ["Received", "Pending", "Overdue"] as const;
const EXPENSE_CATEGORIES = ["Vendor", "Labour", "Transport", "Material", "Food/Stay", "Emergency", "Other"] as const;

function computeCostItem(base: { quantity: number; actualUnitCost: number; marginPercent: number; doctorUnitPrice: number }): Pick<CostItem, "totalActualCost" | "totalDoctorPrice" | "profit"> {
  const totalActualCost = base.quantity * base.actualUnitCost;
  const totalDoctorPrice = base.quantity * base.doctorUnitPrice;
  const profit = totalDoctorPrice - totalActualCost;
  return { totalActualCost, totalDoctorPrice, profit };
}

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const settings = getSettings();

  const [project, setProject] = useState<Project | null>(() => getProject(id) ?? null);

  const [costDialog, setCostDialog] = useState(false);
  const [editingCost, setEditingCost] = useState<CostItem | null>(null);
  const [costForm, setCostForm] = useState({ name: "", category: CATEGORIES[0], quantity: 1, unit: "sqft", actualUnitCost: 0, marginPercent: 20, doctorUnitPrice: 0 });

  const [payDialog, setPayDialog] = useState(false);
  const [editingPay, setEditingPay] = useState<Payment | null>(null);
  const [payForm, setPayForm] = useState({ title: "", amount: 0, date: "", mode: "Bank Transfer" as Payment["mode"], status: "Pending" as Payment["status"], notes: "" });

  const [expDialog, setExpDialog] = useState(false);
  const [editingExp, setEditingExp] = useState<Expense | null>(null);
  const [expForm, setExpForm] = useState({ title: "", category: "Material" as Expense["category"], amount: 0, date: "", paidTo: "", notes: "" });

  const [deleteTarget, setDeleteTarget] = useState<{ type: "cost" | "payment" | "expense"; id: string } | null>(null);

  const [quoteModal, setQuoteModal] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ desiredMargin: settings.defaultMargin, riskBuffer: settings.defaultRiskBuffer, gst: settings.defaultGst, discount: 0 });

  function save(updated: Project) {
    upsertProject(updated);
    setProject(updated);
  }

  const totalActualCost = project?.costItems.reduce((a, c) => a + c.totalActualCost, 0) ?? 0;
  const totalDoctorPrice = project?.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0) ?? 0;
  const totalExpenses = project?.expenses.reduce((a, e) => a + e.amount, 0) ?? 0;
  const totalReceived = project?.payments.filter((p) => p.status === "Received").reduce((a, p) => a + p.amount, 0) ?? 0;
  const totalPending = Math.max(0, (project?.quotedAmount ?? 0) - totalReceived);
  const payCompletion = project?.quotedAmount ? (totalReceived / project.quotedAmount) * 100 : 0;
  const expectedProfit = totalDoctorPrice - totalActualCost;
  const realProfit = totalReceived - totalExpenses;
  const profitMargin = totalDoctorPrice > 0 ? (expectedProfit / totalDoctorPrice) * 100 : 0;

  const suggestedQuote = useMemo(() => {
    const baseCost = totalActualCost;
    const desiredProfit = baseCost * (quoteForm.desiredMargin / 100);
    const riskBuf = baseCost * (quoteForm.riskBuffer / 100);
    const beforeGst = baseCost + desiredProfit + riskBuf - quoteForm.discount;
    const gstAmt = beforeGst * (quoteForm.gst / 100);
    const grandTotal = beforeGst + gstAmt;
    const minSafe = baseCost + desiredProfit;
    return { baseCost, desiredProfit, riskBuf, beforeGst, gstAmt, grandTotal, minSafe };
  }, [totalActualCost, quoteForm]);

  if (!project) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-60 text-center">
          <p className="text-muted-foreground">Project not found.</p>
          <Button className="mt-4" onClick={() => setLocation("/projects")}>Back to Projects</Button>
        </div>
      </Layout>
    );
  }

  const currentProject = project;

  // -------- Cost Item Handlers --------
  function openAddCost() {
    setEditingCost(null);
    const dUp = 0;
    setCostForm({ name: "", category: CATEGORIES[0], quantity: 1, unit: "sqft", actualUnitCost: 0, marginPercent: 20, doctorUnitPrice: dUp });
    setCostDialog(true);
  }
  function openEditCost(c: CostItem) {
    setEditingCost(c);
    setCostForm({ name: c.name, category: c.category, quantity: c.quantity, unit: c.unit, actualUnitCost: c.actualUnitCost, marginPercent: c.marginPercent, doctorUnitPrice: c.doctorUnitPrice });
    setCostDialog(true);
  }
  function handleCostMarginChange(margin: number) {
    const dp = costForm.actualUnitCost * (1 + margin / 100);
    setCostForm((p) => ({ ...p, marginPercent: margin, doctorUnitPrice: parseFloat(dp.toFixed(2)) }));
  }
  function handleCostDoctorPriceChange(dp: number) {
    const margin = costForm.actualUnitCost > 0 ? ((dp - costForm.actualUnitCost) / costForm.actualUnitCost) * 100 : 0;
    setCostForm((p) => ({ ...p, doctorUnitPrice: dp, marginPercent: parseFloat(margin.toFixed(2)) }));
  }
  function handleCostActualCostChange(ac: number) {
    const dp = ac * (1 + costForm.marginPercent / 100);
    setCostForm((p) => ({ ...p, actualUnitCost: ac, doctorUnitPrice: parseFloat(dp.toFixed(2)) }));
  }
  function saveCost() {
    if (!costForm.name) { toast({ title: "Item name required", variant: "destructive" }); return; }
    const computed = computeCostItem(costForm);
    if (editingCost) {
      const updated = { ...currentProject, costItems: currentProject.costItems.map((c) => c.id === editingCost.id ? { ...editingCost, ...costForm, ...computed } : c) };
      save(updated);
    } else {
      const newItem: CostItem = { ...costForm, id: generateId(), ...computed };
      save({ ...currentProject, costItems: [...currentProject.costItems, newItem] });
    }
    setCostDialog(false);
    toast({ title: editingCost ? "Item updated" : "Item added" });
  }

  // -------- Payment Handlers --------
  function openAddPay() { setEditingPay(null); setPayForm({ title: "", amount: 0, date: new Date().toISOString().slice(0, 10), mode: "Bank Transfer", status: "Pending", notes: "" }); setPayDialog(true); }
  function openEditPay(p: Payment) { setEditingPay(p); setPayForm({ title: p.title, amount: p.amount, date: p.date, mode: p.mode, status: p.status, notes: p.notes }); setPayDialog(true); }
  function savePay() {
    if (!payForm.title) { toast({ title: "Title required", variant: "destructive" }); return; }
    if (editingPay) {
      save({ ...currentProject, payments: currentProject.payments.map((p) => p.id === editingPay.id ? { ...editingPay, ...payForm } : p) });
    } else {
      save({ ...currentProject, payments: [...currentProject.payments, { ...payForm, id: generateId() }] });
    }
    setPayDialog(false);
    toast({ title: editingPay ? "Payment updated" : "Payment added" });
  }

  // -------- Expense Handlers --------
  function openAddExp() { setEditingExp(null); setExpForm({ title: "", category: "Material", amount: 0, date: new Date().toISOString().slice(0, 10), paidTo: "", notes: "" }); setExpDialog(true); }
  function openEditExp(e: Expense) { setEditingExp(e); setExpForm({ title: e.title, category: e.category, amount: e.amount, date: e.date, paidTo: e.paidTo, notes: e.notes }); setExpDialog(true); }
  function saveExp() {
    if (!expForm.title) { toast({ title: "Title required", variant: "destructive" }); return; }
    if (editingExp) {
      save({ ...currentProject, expenses: currentProject.expenses.map((e) => e.id === editingExp.id ? { ...editingExp, ...expForm } : e) });
    } else {
      save({ ...currentProject, expenses: [...currentProject.expenses, { ...expForm, id: generateId() }] });
    }
    setExpDialog(false);
    toast({ title: editingExp ? "Expense updated" : "Expense added" });
  }

  // -------- Delete Handler --------
  function handleDelete() {
    if (!deleteTarget) return;
    if (deleteTarget.type === "cost") save({ ...currentProject, costItems: currentProject.costItems.filter((c) => c.id !== deleteTarget.id) });
    if (deleteTarget.type === "payment") save({ ...currentProject, payments: currentProject.payments.filter((p) => p.id !== deleteTarget.id) });
    if (deleteTarget.type === "expense") save({ ...currentProject, expenses: currentProject.expenses.filter((e) => e.id !== deleteTarget.id) });
    setDeleteTarget(null);
    toast({ title: "Deleted" });
  }

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Button variant="outline" size="icon" className="h-8 w-8 flex-shrink-0" onClick={() => setLocation("/projects")} data-testid="btn-back">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-foreground truncate">{project.name}</h1>
            <p className="text-muted-foreground text-sm">{project.hospital} · {project.city}</p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <span className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>{project.status}</span>
            <Link href={`/projects/${id}/quotation`}>
              <Button variant="outline" size="sm" data-testid="btn-view-quotation" className="gap-1.5">
                <Eye className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Quotation</span>
              </Button>
            </Link>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 mb-4" data-testid="project-tabs">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="cost">Cost Items</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
            <TabsTrigger value="profit">Profit Summary</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border bg-card shadow-sm p-5 space-y-3">
                <h3 className="font-semibold text-foreground">Project Information</h3>
                {[
                  ["Doctor", project.doctor], ["Phone", project.phone],
                  ["Hospital", project.hospital], ["City", project.city],
                  ["Type", project.type], ["Status", project.status],
                  ["Start Date", project.startDate ? new Date(project.startDate).toLocaleDateString("en-IN") : "—"],
                  ["Deadline", project.deadline ? new Date(project.deadline).toLocaleDateString("en-IN") : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm border-b pb-2 last:border-0">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-foreground text-right">{v || "—"}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border bg-card shadow-sm p-5 space-y-3">
                <h3 className="font-semibold text-foreground">Financial Snapshot</h3>
                {[
                  ["Quoted Amount", formatINR(project.quotedAmount)],
                  ["Total Actual Cost", formatINR(totalActualCost)],
                  ["Total Doctor Price", formatINR(totalDoctorPrice)],
                  ["Total Received", formatINR(totalReceived)],
                  ["Total Pending", formatINR(totalPending)],
                  ["Total Expenses", formatINR(totalExpenses)],
                  ["Expected Profit", formatINR(expectedProfit)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm border-b pb-2 last:border-0">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium text-foreground">{v}</span>
                  </div>
                ))}
              </div>
              {project.notes && (
                <div className="md:col-span-2 rounded-xl border bg-card shadow-sm p-5">
                  <h3 className="font-semibold text-foreground mb-2">Notes</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{project.notes}</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Cost Items Tab */}
          <TabsContent value="cost">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Cost Items</h2>
                <div className="flex gap-2">
                  <Button onClick={() => setQuoteModal(true)} variant="outline" size="sm" data-testid="btn-suggest-quote" className="gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-yellow-500" />
                    Suggest Quote
                  </Button>
                  <Button onClick={openAddCost} size="sm" data-testid="btn-add-cost-item" className="gap-1.5">
                    <PlusCircle className="h-3.5 w-3.5" />
                    Add Item
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/30">
                        {["Item", "Category", "Qty", "Unit", "Actual Cost", "Margin%", "Doctor Price", "Total Actual", "Total Doctor", "Profit", ""].map((h) => (
                          <th key={h} className="text-left px-3 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.costItems.map((c) => (
                        <tr key={c.id} data-testid={`row-cost-${c.id}`} className="border-b last:border-0 hover:bg-muted/20">
                          <td className="px-3 py-2.5 font-medium whitespace-nowrap">{c.name}</td>
                          <td className="px-3 py-2.5 text-muted-foreground text-xs whitespace-nowrap">{c.category}</td>
                          <td className="px-3 py-2.5 text-right">{c.quantity}</td>
                          <td className="px-3 py-2.5 text-muted-foreground text-xs">{c.unit}</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatINR(c.actualUnitCost)}</td>
                          <td className="px-3 py-2.5 text-right text-yellow-600">{c.marginPercent.toFixed(1)}%</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatINR(c.doctorUnitPrice)}</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap text-muted-foreground">{formatINR(c.totalActualCost)}</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap font-medium">{formatINR(c.totalDoctorPrice)}</td>
                          <td className={`px-3 py-2.5 text-right whitespace-nowrap font-semibold ${c.profit >= 0 ? "text-green-600" : "text-red-600"}`}>{formatINR(c.profit)}</td>
                          <td className="px-3 py-2.5">
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => openEditCost(c)} data-testid={`btn-edit-cost-${c.id}`}><Edit2 className="h-3 w-3" /></Button>
                              <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => setDeleteTarget({ type: "cost", id: c.id })} data-testid={`btn-delete-cost-${c.id}`}><Trash2 className="h-3 w-3" /></Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {project.costItems.length > 0 && (
                        <tr className="bg-muted/30 font-semibold">
                          <td colSpan={7} className="px-3 py-2.5 text-right text-xs text-muted-foreground">Totals</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatINR(totalActualCost)}</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap">{formatINR(totalDoctorPrice)}</td>
                          <td className="px-3 py-2.5 text-right whitespace-nowrap text-green-600">{formatINR(expectedProfit)}</td>
                          <td />
                        </tr>
                      )}
                      {project.costItems.length === 0 && (
                        <tr><td colSpan={11} className="px-5 py-10 text-center text-muted-foreground text-sm">No cost items yet. Click "Add Item" to get started.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Payment Tracker</h2>
                <Button onClick={openAddPay} size="sm" data-testid="btn-add-payment" className="gap-1.5">
                  <PlusCircle className="h-3.5 w-3.5" />Add Payment
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Total Quote", value: formatINR(project.quotedAmount), color: "text-foreground" },
                  { label: "Received", value: formatINR(totalReceived), color: "text-green-600" },
                  { label: "Pending", value: formatINR(totalPending), color: "text-orange-500" },
                  { label: "Completion", value: `${payCompletion.toFixed(0)}%`, color: "text-primary" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="rounded-xl border bg-card p-4 shadow-sm">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className={`text-lg font-bold mt-0.5 ${color}`}>{value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border bg-card p-4 shadow-sm">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Payment Progress</span>
                  <span>{payCompletion.toFixed(0)}%</span>
                </div>
                <Progress value={Math.min(100, payCompletion)} data-testid="payment-progress" className="h-2.5" />
              </div>

              <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/30">
                        {["Title", "Amount", "Date", "Mode", "Status", "Notes", ""].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.payments.map((p) => (
                        <tr key={p.id} data-testid={`row-payment-${p.id}`} className="border-b last:border-0 hover:bg-muted/20">
                          <td className="px-4 py-2.5 font-medium">{p.title}</td>
                          <td className="px-4 py-2.5 font-semibold text-green-600 whitespace-nowrap">{formatINR(p.amount)}</td>
                          <td className="px-4 py-2.5 text-muted-foreground text-xs whitespace-nowrap">{p.date ? new Date(p.date).toLocaleDateString("en-IN") : "—"}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">{p.mode}</td>
                          <td className="px-4 py-2.5">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${p.status === "Received" ? "bg-green-100 text-green-800" : p.status === "Overdue" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}`}>{p.status}</span>
                          </td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground max-w-[160px] truncate">{p.notes || "—"}</td>
                          <td className="px-4 py-2.5">
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => openEditPay(p)} data-testid={`btn-edit-payment-${p.id}`}><Edit2 className="h-3 w-3" /></Button>
                              <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => setDeleteTarget({ type: "payment", id: p.id })} data-testid={`btn-delete-payment-${p.id}`}><Trash2 className="h-3 w-3" /></Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {project.payments.length === 0 && (
                        <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground text-sm">No payments recorded yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Expenses Tab */}
          <TabsContent value="expenses">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Expense Tracker</h2>
                <Button onClick={openAddExp} size="sm" data-testid="btn-add-expense" className="gap-1.5">
                  <PlusCircle className="h-3.5 w-3.5" />Add Expense
                </Button>
              </div>

              {totalExpenses > totalActualCost && totalActualCost > 0 && (
                <div className="flex items-center gap-3 p-4 rounded-xl border border-destructive/40 bg-destructive/5 text-destructive" data-testid="expense-warning">
                  <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm font-medium">Cost exceeded by {formatINR(totalExpenses - totalActualCost)}. Profit reduced.</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border bg-card p-4 shadow-sm">
                  <p className="text-xs text-muted-foreground">Total Expenses</p>
                  <p className="text-lg font-bold mt-0.5 text-red-600">{formatINR(totalExpenses)}</p>
                </div>
                <div className="rounded-xl border bg-card p-4 shadow-sm">
                  <p className="text-xs text-muted-foreground">vs. Actual Cost</p>
                  <p className={`text-lg font-bold mt-0.5 ${totalExpenses <= totalActualCost ? "text-green-600" : "text-red-600"}`}>
                    {formatINR(totalActualCost)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/30">
                        {["Title", "Category", "Amount", "Date", "Paid To", "Notes", ""].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.expenses.map((e) => (
                        <tr key={e.id} data-testid={`row-expense-${e.id}`} className="border-b last:border-0 hover:bg-muted/20">
                          <td className="px-4 py-2.5 font-medium">{e.title}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">{e.category}</td>
                          <td className="px-4 py-2.5 font-semibold text-red-600 whitespace-nowrap">{formatINR(e.amount)}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground whitespace-nowrap">{e.date ? new Date(e.date).toLocaleDateString("en-IN") : "—"}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground">{e.paidTo || "—"}</td>
                          <td className="px-4 py-2.5 text-xs text-muted-foreground max-w-[140px] truncate">{e.notes || "—"}</td>
                          <td className="px-4 py-2.5">
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => openEditExp(e)} data-testid={`btn-edit-expense-${e.id}`}><Edit2 className="h-3 w-3" /></Button>
                              <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => setDeleteTarget({ type: "expense", id: e.id })} data-testid={`btn-delete-expense-${e.id}`}><Trash2 className="h-3 w-3" /></Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {project.expenses.length === 0 && (
                        <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground text-sm">No expenses recorded yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Profit Summary Tab */}
          <TabsContent value="profit">
            <div className="space-y-4">
              <h2 className="font-semibold text-foreground">Profit Summary</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Total Actual Item Cost", value: formatINR(totalActualCost), color: "text-foreground" },
                  { label: "Total Doctor Quote", value: formatINR(totalDoctorPrice), color: "text-foreground" },
                  { label: "Total Expenses", value: formatINR(totalExpenses), color: "text-red-600" },
                  { label: "Received Payment", value: formatINR(totalReceived), color: "text-green-600" },
                  { label: "Pending Payment", value: formatINR(totalPending), color: "text-orange-500" },
                  { label: "Expected Profit", value: formatINR(expectedProfit), color: expectedProfit >= 0 ? "text-green-600" : "text-red-600" },
                  { label: "Real Profit (Received - Expenses)", value: formatINR(realProfit), color: realProfit >= 0 ? "text-green-600" : "text-red-600" },
                  { label: "Profit Margin %", value: `${profitMargin.toFixed(2)}%`, color: getProfitColor(profitMargin) },
                ].map(({ label, value, color }) => (
                  <div key={label} className="rounded-xl border bg-card shadow-sm p-4 flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <span className={`text-base font-bold ${color}`}>{value}</span>
                  </div>
                ))}
              </div>

              <div className={`flex items-start gap-3 p-4 rounded-xl border ${profitMargin >= 20 ? "border-green-300 bg-green-50" : profitMargin >= 10 ? "border-yellow-300 bg-yellow-50" : "border-red-300 bg-red-50"}`} data-testid="profit-status">
                {profitMargin >= 20
                  ? <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  : <AlertTriangle className={`h-5 w-5 flex-shrink-0 mt-0.5 ${profitMargin >= 10 ? "text-yellow-600" : "text-red-600"}`} />
                }
                <div>
                  <p className={`font-medium text-sm ${profitMargin >= 20 ? "text-green-800" : profitMargin >= 10 ? "text-yellow-800" : "text-red-800"}`}>
                    {profitMargin >= 20 ? "Healthy margin" : profitMargin >= 10 ? "Low margin — monitor costs closely" : profitMargin < 0 ? "Project at loss" : "Very low margin — at risk"}
                  </p>
                  <p className={`text-xs mt-0.5 ${profitMargin >= 20 ? "text-green-700" : profitMargin >= 10 ? "text-yellow-700" : "text-red-700"}`}>
                    Current margin: {profitMargin.toFixed(2)}% {profitMargin >= 20 ? "— Great profitability" : profitMargin >= 10 ? "— Consider reducing costs or increasing quote" : "— Immediate attention required"}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* ---- Cost Item Dialog ---- */}
      <Dialog open={costDialog} onOpenChange={setCostDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editingCost ? "Edit Cost Item" : "Add Cost Item"}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Item Name *</Label>
              <Input data-testid="input-cost-name" value={costForm.name} onChange={(e) => setCostForm((p) => ({ ...p, name: e.target.value }))} className="mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Category</Label>
                <Select value={costForm.category} onValueChange={(v) => setCostForm((p) => ({ ...p, category: v }))}>
                  <SelectTrigger data-testid="select-cost-category" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Unit</Label>
                <Input data-testid="input-cost-unit" value={costForm.unit} onChange={(e) => setCostForm((p) => ({ ...p, unit: e.target.value }))} className="mt-1" placeholder="sqft, nos, lot..." />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Quantity</Label>
                <Input type="number" data-testid="input-cost-quantity" value={costForm.quantity} onChange={(e) => setCostForm((p) => ({ ...p, quantity: Number(e.target.value) }))} className="mt-1" min={1} />
              </div>
              <div>
                <Label>Actual Unit Cost (₹)</Label>
                <Input type="number" data-testid="input-cost-actual" value={costForm.actualUnitCost || ""} onChange={(e) => handleCostActualCostChange(Number(e.target.value))} className="mt-1" min={0} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Margin %</Label>
                <Input type="number" data-testid="input-cost-margin" value={costForm.marginPercent} onChange={(e) => handleCostMarginChange(Number(e.target.value))} className="mt-1" min={0} />
              </div>
              <div>
                <Label>Doctor Unit Price (₹)</Label>
                <Input type="number" data-testid="input-cost-doctor-price" value={costForm.doctorUnitPrice || ""} onChange={(e) => handleCostDoctorPriceChange(Number(e.target.value))} className="mt-1" min={0} />
              </div>
            </div>
            <div className="rounded-lg bg-muted/50 p-3 text-sm grid grid-cols-3 gap-2 text-center">
              <div><p className="text-xs text-muted-foreground">Total Actual</p><p className="font-semibold">{formatINR(costForm.quantity * costForm.actualUnitCost)}</p></div>
              <div><p className="text-xs text-muted-foreground">Total Doctor</p><p className="font-semibold">{formatINR(costForm.quantity * costForm.doctorUnitPrice)}</p></div>
              <div><p className="text-xs text-muted-foreground">Profit</p><p className={`font-semibold ${(costForm.quantity * (costForm.doctorUnitPrice - costForm.actualUnitCost)) >= 0 ? "text-green-600" : "text-red-600"}`}>{formatINR(costForm.quantity * (costForm.doctorUnitPrice - costForm.actualUnitCost))}</p></div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCostDialog(false)}>Cancel</Button>
            <Button data-testid="btn-save-cost-item" onClick={saveCost}>{editingCost ? "Update" : "Add"} Item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---- Payment Dialog ---- */}
      <Dialog open={payDialog} onOpenChange={setPayDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editingPay ? "Edit Payment" : "Add Payment"}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Title *</Label>
              <Input data-testid="input-payment-title" value={payForm.title} onChange={(e) => setPayForm((p) => ({ ...p, title: e.target.value }))} className="mt-1" placeholder="e.g. Advance Payment" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Amount (₹)</Label>
                <Input type="number" data-testid="input-payment-amount" value={payForm.amount || ""} onChange={(e) => setPayForm((p) => ({ ...p, amount: Number(e.target.value) }))} className="mt-1" />
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" data-testid="input-payment-date" value={payForm.date} onChange={(e) => setPayForm((p) => ({ ...p, date: e.target.value }))} className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Mode</Label>
                <Select value={payForm.mode} onValueChange={(v) => setPayForm((p) => ({ ...p, mode: v as Payment["mode"] }))}>
                  <SelectTrigger data-testid="select-payment-mode" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{PAYMENT_MODES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Status</Label>
                <Select value={payForm.status} onValueChange={(v) => setPayForm((p) => ({ ...p, status: v as Payment["status"] }))}>
                  <SelectTrigger data-testid="select-payment-status" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea data-testid="input-payment-notes" value={payForm.notes} onChange={(e) => setPayForm((p) => ({ ...p, notes: e.target.value }))} className="mt-1" rows={2} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPayDialog(false)}>Cancel</Button>
            <Button data-testid="btn-save-payment" onClick={savePay}>{editingPay ? "Update" : "Add"} Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---- Expense Dialog ---- */}
      <Dialog open={expDialog} onOpenChange={setExpDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editingExp ? "Edit Expense" : "Add Expense"}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Title *</Label>
              <Input data-testid="input-expense-title" value={expForm.title} onChange={(e) => setExpForm((p) => ({ ...p, title: e.target.value }))} className="mt-1" placeholder="e.g. Material Purchase" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Category</Label>
                <Select value={expForm.category} onValueChange={(v) => setExpForm((p) => ({ ...p, category: v as Expense["category"] }))}>
                  <SelectTrigger data-testid="select-expense-category" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{EXPENSE_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Amount (₹)</Label>
                <Input type="number" data-testid="input-expense-amount" value={expForm.amount || ""} onChange={(e) => setExpForm((p) => ({ ...p, amount: Number(e.target.value) }))} className="mt-1" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Date</Label>
                <Input type="date" data-testid="input-expense-date" value={expForm.date} onChange={(e) => setExpForm((p) => ({ ...p, date: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>Paid To</Label>
                <Input data-testid="input-expense-paid-to" value={expForm.paidTo} onChange={(e) => setExpForm((p) => ({ ...p, paidTo: e.target.value }))} className="mt-1" placeholder="Vendor / Person" />
              </div>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea data-testid="input-expense-notes" value={expForm.notes} onChange={(e) => setExpForm((p) => ({ ...p, notes: e.target.value }))} className="mt-1" rows={2} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setExpDialog(false)}>Cancel</Button>
            <Button data-testid="btn-save-expense" onClick={saveExp}>{editingExp ? "Update" : "Add"} Expense</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---- Suggest Quote Modal ---- */}
      <Dialog open={quoteModal} onOpenChange={setQuoteModal}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              Suggest Doctor Quote
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Desired Margin %</Label>
                <Input type="number" data-testid="input-desired-margin" value={quoteForm.desiredMargin} onChange={(e) => setQuoteForm((p) => ({ ...p, desiredMargin: Number(e.target.value) }))} className="mt-1" min={0} />
              </div>
              <div>
                <Label>Risk Buffer %</Label>
                <Input type="number" data-testid="input-risk-buffer" value={quoteForm.riskBuffer} onChange={(e) => setQuoteForm((p) => ({ ...p, riskBuffer: Number(e.target.value) }))} className="mt-1" min={0} />
              </div>
              <div>
                <Label>GST %</Label>
                <Input type="number" data-testid="input-quote-gst" value={quoteForm.gst} onChange={(e) => setQuoteForm((p) => ({ ...p, gst: Number(e.target.value) }))} className="mt-1" min={0} />
              </div>
              <div>
                <Label>Discount (₹)</Label>
                <Input type="number" data-testid="input-quote-discount" value={quoteForm.discount || ""} onChange={(e) => setQuoteForm((p) => ({ ...p, discount: Number(e.target.value) }))} className="mt-1" min={0} placeholder="0" />
              </div>
            </div>

            <div className="rounded-xl border bg-muted/30 p-4 space-y-2.5 text-sm">
              {[
                ["Actual Project Cost", formatINR(suggestedQuote.baseCost)],
                [`Desired Profit (${quoteForm.desiredMargin}%)`, formatINR(suggestedQuote.desiredProfit)],
                [`Risk Buffer (${quoteForm.riskBuffer}%)`, formatINR(suggestedQuote.riskBuf)],
                ["Discount", quoteForm.discount > 0 ? `- ${formatINR(quoteForm.discount)}` : formatINR(0)],
                ["Quote Before GST", formatINR(suggestedQuote.beforeGst)],
                [`GST Amount (${quoteForm.gst}%)`, formatINR(suggestedQuote.gstAmt)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
              <div className="flex justify-between border-t pt-2 font-bold text-base">
                <span>Grand Total</span>
                <span className="text-primary">{formatINR(suggestedQuote.grandTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Minimum Safe Quote</span>
                <span className="font-semibold text-orange-600">{formatINR(suggestedQuote.minSafe)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Negotiation Limit</span>
                <span className="font-semibold text-orange-600">{formatINR(suggestedQuote.minSafe)}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg border border-destructive/30 bg-destructive/5">
              <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-xs text-destructive">Do not quote below the minimum safe quote or your profit may become too low.</p>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setQuoteModal(false)}>Close</Button>
            <Button data-testid="btn-apply-quote" onClick={() => {
              save({ ...project, quotedAmount: Math.round(suggestedQuote.grandTotal) });
              setQuoteModal(false);
              toast({ title: "Quote applied", description: `Quoted amount set to ${formatINR(suggestedQuote.grandTotal)}` });
            }}>Apply Suggested Quote to Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---- Delete Confirm ---- */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. The item will be permanently removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
