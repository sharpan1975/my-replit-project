import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ScanLine, 
  Package, 
  Calculator, 
  TrendingUp, 
  Users, 
  Bot, 
  Menu,
  Settings,
  LogOut
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Data Ingestion (OCR)", icon: ScanLine, href: "/ingest" },
  { label: "Products & Prices", icon: Package, href: "/products" },
  { label: "Profit Calculator", icon: Calculator, href: "/calculator" },
  { label: "Forecasting AI", icon: TrendingUp, href: "/forecast" },
  { label: "Buyers & Deals", icon: Users, href: "/buyers" },
  { label: "AI Assistant", icon: Bot, href: "/assistant" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border/50">
        <div className="flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl tracking-tight leading-none">ExportFlow</h1>
            <span className="text-xs text-sidebar-foreground/60 font-medium">Global Trade Intelligence</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div 
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                  ${isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md shadow-primary/20" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }
                `}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-sidebar-primary-foreground" : "text-sidebar-foreground/60"}`} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border/50">
        <div className="bg-sidebar-accent/50 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="w-10 h-10 border border-sidebar-border">
              <AvatarFallback className="bg-primary/20 text-primary font-bold">JD</AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="font-medium text-sm truncate">John Exporter</p>
              <p className="text-xs text-sidebar-foreground/50 truncate">Premium Plan</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full bg-sidebar border-sidebar-border hover:bg-sidebar-accent text-xs h-8">
            <Settings className="w-3 h-3 mr-2" /> Settings
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 shrink-0 h-full">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 w-80 border-r-0">
          <NavContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="md:hidden h-16 border-b bg-card flex items-center px-4 justify-between shrink-0">
          <div className="flex items-center gap-2">
             <div className="bg-primary/10 p-1.5 rounded-md">
                <Package className="w-5 h-5 text-primary" />
             </div>
             <span className="font-display font-bold text-lg">ExportFlow</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(true)}>
            <Menu className="w-6 h-6" />
          </Button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}