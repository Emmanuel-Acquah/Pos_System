import { useState } from "react";
import { Zap, Package, BarChart3, Users, Store, CheckCircle2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/components/Shared/AuthForms/LoginForm";
import { SignupForm } from "@/components/Shared/AuthForms/SignupForm";

// ─── Branding panel ───────────────────────────────────────────────────────────

const FEATURES = [
  { icon: Zap,       text: "Fast checkout & barcode scanning" },
  { icon: Package,   text: "Real-time inventory management"   },
  { icon: BarChart3, text: "Sales reports & analytics"        },
  { icon: Users,     text: "Multi-role access control"        },
];

function BrandPanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between bg-sidebar text-sidebar-foreground p-10 w-105 shrink-0">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Store className="h-4 w-4" />
        </span>
        <span className="text-base font-semibold tracking-tight">ShopPOS</span>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold leading-snug">
            Point of Sale system<br />for modern retail
          </h2>
          <p className="text-sm text-sidebar-foreground/60">
            Manage sales, inventory, and your team — all in one place.
          </p>
        </div>

        <Separator className="bg-sidebar-foreground/10" />

        <ul className="flex flex-col gap-4">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sidebar-foreground/10">
                <Icon className="h-3.5 w-3.5 text-sidebar-foreground/70" />
              </span>
              <span className="text-sm text-sidebar-foreground/80">{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-sidebar-foreground/40">
        © {new Date().getFullYear()} ShopPOS · Kumasi, Ghana
      </p>
    </div>
  );
}

// ─── Success state ────────────────────────────────────────────────────────────

function SuccessState({ tab, data, onBack }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center py-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40">
        <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground">
          {tab === "login" ? "Welcome back!" : "Account created!"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {tab === "login"
            ? `Signed in as ${data.email} · ${data.role}`
            : `${data.name} registered as ${data.role}`}
        </p>
      </div>
      <Button className="w-full" onClick={onBack}>
        {tab === "login" ? "Go to dashboard →" : "Sign in now →"}
      </Button>
    </div>
  );
}

// ─── Auth page ────────────────────────────────────────────────────────────────

export default function Authpage() {
  const [success, setSuccess] = useState(null);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <BrandPanel />

      {/* Right — form area */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* Mobile top bar */}
        <div className="flex items-center gap-2 px-6 py-5 lg:hidden border-b border-border">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Store className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-semibold">ShopPOS</span>
        </div>

        <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            {success ? (
              <SuccessState
                tab={success.tab}
                data={success.data}
                onBack={() => setSuccess(null)}
              />
            ) : (
              <Tabs defaultValue="login" className="w-full">
                <div className="mb-7">
                  <h1 className="text-xl font-bold text-foreground">Staff portal</h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    Sign in or register a new staff account below
                  </p>
                </div>

                <TabsList className="w-full mb-8">
                  <TabsTrigger value="login" className="flex-1">Sign in</TabsTrigger>
                  <TabsTrigger value="register" className="flex-1">Create account</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <LoginForm onSuccess={data => setSuccess({ tab: "login", data })} />
                </TabsContent>

                <TabsContent value="register">
                  <SignupForm onSuccess={data => setSuccess({ tab: "register", data })} />
                </TabsContent>
              </Tabs>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
