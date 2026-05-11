import { useState } from "react";
import { useLocation } from "wouter";
import { Building2, UserPlus } from "lucide-react";
import { setAuth } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setAuth(true);
    toast({ title: "Account created", description: "Welcome to OT Project Manager." });
    setLocation("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4">
      <div className="w-full max-w-md">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 mb-4">
              <Building2 className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-white">Create your account</h1>
            <p className="text-white/60 text-sm mt-1">Start managing OT projects smarter</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <Label className="text-white/80 text-sm" htmlFor="name">Name</Label>
              <Input id="name" data-testid="input-signup-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" placeholder="Your name" required />
            </div>
            <div>
              <Label className="text-white/80 text-sm" htmlFor="signup-email">Email</Label>
              <Input id="signup-email" type="email" data-testid="input-signup-email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" placeholder="name@company.com" required />
            </div>
            <div>
              <Label className="text-white/80 text-sm" htmlFor="signup-password">Password</Label>
              <Input id="signup-password" type="password" data-testid="input-signup-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 bg-white/10 border-white/20 text-white placeholder:text-white/40" placeholder="Create a password" required />
            </div>
            <Button type="submit" data-testid="btn-signup" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <UserPlus className="h-4 w-4 mr-2" />
              Sign Up
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
