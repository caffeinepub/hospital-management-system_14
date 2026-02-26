import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { HospitalsPage } from "./pages/HospitalsPage";
import { PatientsPage } from "./pages/PatientsPage";
import { SearchByCityPage } from "./pages/SearchByCityPage";
import {
  Building2,
  Users,
  MapPin,
  Activity,
  Menu,
  X,
  HeartPulse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Page = "hospitals" | "patients" | "search";

const NAV_ITEMS: {
  id: Page;
  label: string;
  icon: React.ElementType;
  description: string;
}[] = [
  {
    id: "hospitals",
    label: "Hospitals",
    icon: Building2,
    description: "Manage registered hospitals",
  },
  {
    id: "patients",
    label: "Patients",
    icon: Users,
    description: "View admitted patients",
  },
  {
    id: "search",
    label: "Search by City",
    icon: MapPin,
    description: "Filter hospitals by city",
  },
];

function Sidebar({
  current,
  onNavigate,
  mobile,
  onClose,
}: {
  current: Page;
  onNavigate: (p: Page) => void;
  mobile?: boolean;
  onClose?: () => void;
}) {
  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar text-sidebar-foreground",
        mobile ? "w-72" : "w-64",
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sidebar-primary/20">
            <HeartPulse className="h-4.5 w-4.5 text-sidebar-primary" />
          </div>
          <div>
            <p className="font-display text-base text-sidebar-foreground leading-tight">
              MediCore
            </p>
            <p className="text-xs text-sidebar-foreground/50 leading-none">
              Hospital Management
            </p>
          </div>
        </div>
        {mobile && onClose && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        <p className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-widest px-3 mb-3">
          Menu
        </p>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              onNavigate(id);
              onClose?.();
            }}
            className={cn(
              "sidebar-nav-item w-full text-left",
              current === id ? "active" : "text-sidebar-foreground/70",
            )}
            aria-current={current === id ? "page" : undefined}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="h-3.5 w-3.5 text-sidebar-primary" />
          <span className="text-xs text-sidebar-foreground/60">
            System Status
          </span>
          <span className="ml-auto inline-block h-2 w-2 rounded-full bg-chart-2 shadow-sm" />
        </div>
        <p className="text-xs text-sidebar-foreground/40">
          © 2026.{" "}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sidebar-foreground/70 transition-colors underline underline-offset-2"
          >
            Built with caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}

function PageHeader({ current }: { current: Page }) {
  const item = NAV_ITEMS.find((n) => n.id === current);
  if (!item) return null;
  const Icon = item.icon;
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
      <Icon className="h-3.5 w-3.5" />
      <span>{item.label}</span>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("hospitals");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function renderPage() {
    switch (currentPage) {
      case "hospitals":
        return <HospitalsPage />;
      case "patients":
        return <PatientsPage />;
      case "search":
        return <SearchByCityPage />;
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:flex shrink-0">
        <Sidebar current={currentPage} onNavigate={setCurrentPage} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 shrink-0 shadow-xl">
            <Sidebar
              current={currentPage}
              onNavigate={setCurrentPage}
              mobile
              onClose={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header className="flex md:hidden items-center gap-3 px-4 py-3 border-b border-border bg-card shadow-xs shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary" />
            <span className="font-display text-base">MediCore</span>
          </div>
          <span className="ml-auto text-xs text-muted-foreground">
            {NAV_ITEMS.find((n) => n.id === currentPage)?.label}
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto">
            <PageHeader current={currentPage} />
            {renderPage()}
          </div>
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  );
}
