import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Building2, LogIn, ArrowRight } from "lucide-react";
import { setAuth } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  function fillDemo() {
    setEmail("demo@otpm.in");
    setPassword("demo123");
  }

  function handleDemoLogin() {
    setAuth(true);
    setLocation("/dashboard");
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === "demo@otpm.in" && password === "demo123") {
        setAuth(true);
        setLocation("/dashboard");
      } else {
        toast({ title: "Invalid credentials", description: "Use demo@otpm.in / demo123", variant: "destructive" });
        setLoading(false);
      }
    }, 500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4">
      <div className="w-full max-w-md">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 mb-4">
              <Building2 className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-white">OT Project Manager</h1>
            <p className="text-white/60 text-sm mt-1">Hospital Infrastructure Project Suite</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label className="text-white/80 text-sm" htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" data-testid="input-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="demo@otpm.in" className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" required />
            </div>
            <div>
              <Label className="text-white/80 text-sm" htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" data-testid="input-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" required />
            </div>

            <Button type="submit" data-testid="btn-login" disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <LogIn className="h-4 w-4 mr-2" />
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            <Button type="button" data-testid="btn-demo-login" variant="outline" onClick={handleDemoLogin} className="w-full border-white/20 text-white/80 hover:bg-white/10 hover:text-white bg-transparent">
              View Demo
            </Button>
            <Button type="button" data-testid="btn-fill-demo" variant="ghost" onClick={fillDemo} className="w-full text-white/70 hover:bg-white/5 hover:text-white">
              Use Demo Account
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between text-xs text-white/40">
            <Link href="/signup" className="hover:text-white/70 inline-flex items-center gap-1">Need an account? Sign Up <ArrowRight className="h-3 w-3" /></Link>
            <span>demo@otpm.in / demo123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
