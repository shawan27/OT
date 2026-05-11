import { useParams, useLocation } from "wouter";
import { getProject, getSettings } from "@/lib/storage";
import { formatINR } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer, Download } from "lucide-react";

export default function QuotationPage() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const project = getProject(id);
  const settings = getSettings();

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Project not found.</p>
          <Button className="mt-4" onClick={() => setLocation("/projects")}>Back to Projects</Button>
        </div>
      </div>
    );
  }

  const gstPercent = settings.defaultGst;
  const subtotal = project.costItems.reduce((a, c) => a + c.totalDoctorPrice, 0);
  const gstAmount = subtotal * (gstPercent / 100);
  const grandTotal = subtotal + gstAmount;
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-background">
      <div className="no-print sticky top-0 bg-background border-b px-6 py-3 flex items-center gap-3 z-10">
        <Button variant="outline" size="sm" onClick={() => setLocation(`/projects/${id}`)} data-testid="btn-back-quotation">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Project
        </Button>
        <Button size="sm" onClick={() => window.print()} data-testid="btn-print-quotation" className="gap-1">
          <Printer className="h-4 w-4" /> Print
        </Button>
        <Button size="sm" variant="outline" data-testid="btn-download-pdf" onClick={() => alert("PDF export will be added later.")} className="gap-1">
          <Download className="h-4 w-4" /> Download PDF
        </Button>
      </div>

      <div className="max-w-4xl mx-auto p-6 md:p-10">
        <div className="border rounded-xl overflow-hidden shadow-sm bg-card">
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 px-8 py-8 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold">{settings.companyName}</h1>
                <p className="text-white/60 text-sm mt-1">Hospital Infrastructure Specialists</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-primary">QUOTATION</p>
                <p className="text-white/60 text-sm mt-1">{today}</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 border-b grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Quotation For</p>
              <p className="font-semibold text-foreground text-lg">{project.doctor}</p>
              <p className="text-muted-foreground">{project.hospital}</p>
              <p className="text-muted-foreground">{project.city}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Project Details</p>
              <p className="font-semibold text-foreground">{project.name}</p>
              <p className="text-muted-foreground text-sm">Type: {project.type}</p>
              {project.startDate && <p className="text-muted-foreground text-sm">Start: {new Date(project.startDate).toLocaleDateString("en-IN")}</p>}
              {project.deadline && <p className="text-muted-foreground text-sm">Deadline: {new Date(project.deadline).toLocaleDateString("en-IN")}</p>}
            </div>
          </div>

          <div className="px-8 py-6">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Items</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">#</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">Item</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">Category</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-muted-foreground">Qty</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">Unit</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-muted-foreground">Unit Price</th>
                    <th className="text-right py-3 px-3 text-xs font-medium text-muted-foreground">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {project.costItems.map((item, i) => (
                    <tr key={item.id} className="border-b last:border-0">
                      <td className="py-3 px-3 text-muted-foreground text-xs">{i + 1}</td>
                      <td className="py-3 px-3 font-medium text-foreground">{item.name}</td>
                      <td className="py-3 px-3 text-muted-foreground text-xs">{item.category}</td>
                      <td className="py-3 px-3 text-right">{item.quantity}</td>
                      <td className="py-3 px-3 text-muted-foreground text-xs">{item.unit}</td>
                      <td className="py-3 px-3 text-right">{formatINR(item.doctorUnitPrice)}</td>
                      <td className="py-3 px-3 text-right font-medium">{formatINR(item.totalDoctorPrice)}</td>
                    </tr>
                  ))}
                  {project.costItems.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-muted-foreground text-sm">No items added yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-6 border-t pt-4 flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST ({gstPercent}%)</span>
                  <span className="font-medium">{formatINR(gstAmount)}</span>
                </div>
                <div className="flex justify-between text-base font-bold border-t pt-2 mt-2">
                  <span>Grand Total</span>
                  <span className="text-primary">{formatINR(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 bg-muted/20 border-t">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Terms & Conditions</p>
            <ul className="space-y-1.5 text-sm text-muted-foreground list-disc list-inside">
              <li>50% advance payment required before work starts.</li>
              <li>Final payment before handover.</li>
              <li>Prices may vary if project scope changes.</li>
              <li>Warranty depends on product/vendor terms.</li>
              <li>Delivery timeline depends on material availability.</li>
            </ul>
          </div>

          <div className="px-8 py-4 border-t text-center text-xs text-muted-foreground">
            This quotation is valid for 30 days from the date of issue. For queries, contact {settings.companyName}.
          </div>
        </div>
      </div>
    </div>
  );
}
