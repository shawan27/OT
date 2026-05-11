import { useState, useMemo } from "react";
import { Link } from "wouter";
import Layout from "@/components/layout/Layout";
import { getProjects, saveProjects, upsertProject, deleteProject, generateId } from "@/lib/storage";
import { Project } from "@/lib/demo-data";
import { formatINR, getStatusColor } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Search, Eye, Edit2, Trash2, FolderKanban } from "lucide-react";

const PROJECT_TYPES = ["Modular OT", "ICU Setup", "Clean Room", "Hospital Renovation", "Medical Gas Pipeline", "Other"] as const;
const PROJECT_STATUSES = ["Planning", "In Progress", "On Hold", "Completed", "Payment Pending"] as const;

const emptyForm = (): Omit<Project, "id" | "costItems" | "payments" | "expenses" | "createdAt"> => ({
  name: "", hospital: "", doctor: "", phone: "", city: "",
  type: "Modular OT", startDate: "", deadline: "", status: "Planning", notes: "", quotedAmount: 0,
});

export default function ProjectsPage() {
  const [projects, setProjects] = useState(() => getProjects());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState(emptyForm());
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const refresh = () => setProjects(getProjects());

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch = !search ||
        p.name.toLowerCase().includes(q) ||
        p.hospital.toLowerCase().includes(q) ||
        p.doctor.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchType = typeFilter === "all" || p.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [projects, search, statusFilter, typeFilter]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }

  function openEdit(p: Project) {
    setEditing(p);
    setForm({
      name: p.name, hospital: p.hospital, doctor: p.doctor, phone: p.phone,
      city: p.city, type: p.type, startDate: p.startDate, deadline: p.deadline,
      status: p.status, notes: p.notes, quotedAmount: p.quotedAmount,
    });
    setDialogOpen(true);
  }

  function handleSave() {
    if (!form.name || !form.hospital) {
      toast({ title: "Please fill project name and hospital", variant: "destructive" });
      return;
    }
    if (editing) {
      const updated: Project = { ...editing, ...form };
      upsertProject(updated);
      toast({ title: "Project updated" });
    } else {
      const newProject: Project = {
        ...form,
        id: generateId(),
        costItems: [],
        payments: [],
        expenses: [],
        createdAt: new Date().toISOString(),
      };
      upsertProject(newProject);
      toast({ title: "Project created" });
    }
    setDialogOpen(false);
    refresh();
  }

  function handleDelete() {
    if (deleteId) {
      deleteProject(deleteId);
      setDeleteId(null);
      refresh();
      toast({ title: "Project deleted" });
    }
  }

  function field(key: keyof typeof form, value: string | number) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <Layout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Projects</h1>
            <p className="text-muted-foreground text-sm mt-0.5">{projects.length} total projects</p>
          </div>
          <Button onClick={openAdd} data-testid="btn-add-project" className="gap-2">
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Add Project</span>
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-testid="input-search"
              placeholder="Search projects, hospitals, doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger data-testid="select-status-filter" className="w-full sm:w-48">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {PROJECT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger data-testid="select-type-filter" className="w-full sm:w-48">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {PROJECT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  {["Project", "Doctor / Hospital", "Type", "Quoted", "Received", "Profit", "Margin", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const received = p.payments.filter((pay) => pay.status === "Received").reduce((a, pay) => a + pay.amount, 0);
                  const profit = p.costItems.reduce((a, c) => a + c.profit, 0);
                  const doctorTotal = p.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0);
                  const margin = doctorTotal > 0 ? (profit / doctorTotal) * 100 : 0;
                  return (
                    <tr key={p.id} data-testid={`row-project-${p.id}`} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.city}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-foreground">{p.doctor}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[160px]">{p.hospital}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{p.type}</td>
                      <td className="px-4 py-3 font-medium whitespace-nowrap">{formatINR(p.quotedAmount)}</td>
                      <td className="px-4 py-3 text-green-600 font-medium whitespace-nowrap">{formatINR(received)}</td>
                      <td className={`px-4 py-3 font-medium whitespace-nowrap ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatINR(profit)}
                      </td>
                      <td className={`px-4 py-3 font-semibold whitespace-nowrap ${margin >= 20 ? "text-green-600" : margin >= 10 ? "text-yellow-600" : "text-red-600"}`}>
                        {margin.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(p.status)}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link href={`/projects/${p.id}`}>
                            <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`btn-view-${p.id}`}>
                              <Eye className="h-3.5 w-3.5" />
                            </Button>
                          </Link>
                          <Button size="icon" variant="ghost" className="h-7 w-7" data-testid={`btn-edit-${p.id}`} onClick={() => openEdit(p)}>
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive hover:text-destructive" data-testid={`btn-delete-${p.id}`} onClick={() => setDeleteId(p.id)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-5 py-12 text-center">
                      <FolderKanban className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
                      <p className="text-muted-foreground">No projects found.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Project" : "Add New Project"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
              <div className="sm:col-span-2">
                <Label>Project Name *</Label>
                <Input data-testid="input-project-name" value={form.name} onChange={(e) => field("name", e.target.value)} className="mt-1" placeholder="e.g. City Care Hospital OT Setup" />
              </div>
              <div className="sm:col-span-2">
                <Label>Hospital / Clinic Name *</Label>
                <Input data-testid="input-hospital" value={form.hospital} onChange={(e) => field("hospital", e.target.value)} className="mt-1" placeholder="e.g. City Care Multi-Specialty Hospital" />
              </div>
              <div>
                <Label>Doctor Name</Label>
                <Input data-testid="input-doctor" value={form.doctor} onChange={(e) => field("doctor", e.target.value)} className="mt-1" placeholder="Dr. Name" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input data-testid="input-phone" value={form.phone} onChange={(e) => field("phone", e.target.value)} className="mt-1" placeholder="9876543210" />
              </div>
              <div>
                <Label>City</Label>
                <Input data-testid="input-city" value={form.city} onChange={(e) => field("city", e.target.value)} className="mt-1" placeholder="Mumbai" />
              </div>
              <div>
                <Label>Project Type</Label>
                <Select value={form.type} onValueChange={(v) => field("type", v)}>
                  <SelectTrigger data-testid="select-project-type" className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Start Date</Label>
                <Input type="date" data-testid="input-start-date" value={form.startDate} onChange={(e) => field("startDate", e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Deadline</Label>
                <Input type="date" data-testid="input-deadline" value={form.deadline} onChange={(e) => field("deadline", e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => field("status", v)}>
                  <SelectTrigger data-testid="select-status" className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quoted Amount (₹)</Label>
                <Input type="number" data-testid="input-quoted-amount" value={form.quotedAmount || ""} onChange={(e) => field("quotedAmount", Number(e.target.value))} className="mt-1" placeholder="0" />
              </div>
              <div className="sm:col-span-2">
                <Label>Notes</Label>
                <Textarea data-testid="input-notes" value={form.notes} onChange={(e) => field("notes", e.target.value)} className="mt-1" rows={3} placeholder="Any additional notes..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button data-testid="btn-save-project" onClick={handleSave}>{editing ? "Update" : "Create"} Project</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Project?</AlertDialogTitle>
              <AlertDialogDescription>This will permanently delete the project and all its data. This action cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Layout>
  );
}
