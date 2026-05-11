import Layout from "@/components/layout/Layout";
import { getSettings, saveSettings, AppSettings } from "@/lib/storage";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Settings as SettingsIcon, Save } from "lucide-react";

export default function SettingsPage() {
  const [form, setForm] = useState<AppSettings>(getSettings());
  const { toast } = useToast();

  function handleChange(key: keyof AppSettings, value: string | number) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    saveSettings(form);
    toast({ title: "Settings saved", description: "Your preferences have been updated." });
  }

  return (
    <Layout>
      <div className="max-w-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <SettingsIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground text-sm">Manage your app preferences</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="rounded-xl border bg-card shadow-sm p-6 space-y-5">
          <div>
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              data-testid="input-company-name"
              value={form.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="currencySymbol">Currency Symbol</Label>
            <Input
              id="currencySymbol"
              data-testid="input-currency-symbol"
              value={form.currencySymbol}
              onChange={(e) => handleChange("currencySymbol", e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="defaultGst">Default GST %</Label>
            <Input
              id="defaultGst"
              type="number"
              data-testid="input-default-gst"
              value={form.defaultGst}
              onChange={(e) => handleChange("defaultGst", Number(e.target.value))}
              className="mt-1"
              min={0}
              max={100}
            />
          </div>
          <div>
            <Label htmlFor="defaultMargin">Default Desired Margin %</Label>
            <Input
              id="defaultMargin"
              type="number"
              data-testid="input-default-margin"
              value={form.defaultMargin}
              onChange={(e) => handleChange("defaultMargin", Number(e.target.value))}
              className="mt-1"
              min={0}
              max={100}
            />
          </div>
          <div>
            <Label htmlFor="defaultRiskBuffer">Default Risk Buffer %</Label>
            <Input
              id="defaultRiskBuffer"
              type="number"
              data-testid="input-default-risk-buffer"
              value={form.defaultRiskBuffer}
              onChange={(e) => handleChange("defaultRiskBuffer", Number(e.target.value))}
              className="mt-1"
              min={0}
              max={100}
            />
          </div>

          <Button type="submit" data-testid="btn-save-settings" className="gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </form>
      </div>
    </Layout>
  );
}
