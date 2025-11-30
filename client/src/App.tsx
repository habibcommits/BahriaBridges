import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Separator } from "@/components/ui/separator";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Report from "@/pages/report";
import logoImage from "@assets/Untitled design_1764535041925.png";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/report/:sectionId" component={Report} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "3.5rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <SidebarInset className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between gap-2 h-14 px-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shrink-0">
                <div className="flex items-center gap-3">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <Separator orientation="vertical" className="h-8" />
                  <div className="flex items-center gap-2">
                    <img 
                      src={logoImage} 
                      alt="Bahria Bridges Logo" 
                      className="h-10 w-10 object-contain"
                      data-testid="img-logo"
                    />
                    <div className="hidden sm:flex flex-col">
                      <span className="text-base font-bold tracking-tight text-foreground" data-testid="text-brand-name">
                        BAHRIA BRIDGES
                      </span>
                      <span className="text-xs text-muted-foreground" data-testid="text-brand-tagline">
                        Cross-Braced (X-Braced) Truss EXPERTS
                      </span>
                    </div>
                  </div>
                </div>
                <ThemeToggle />
              </header>
              <main className="flex-1 overflow-hidden">
                <Router />
              </main>
              <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shrink-0 py-3 px-4">
                <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                  <div data-testid="text-copyright">
                    Cross-Braced (X-Braced) Truss — Structural Analysis Report / Engineering Mechanics Project I
                  </div>
                  <div className="font-semibold text-foreground" data-testid="text-footer-brand">
                    BAHRIA BRIDGES / Cross-Braced (X-Braced) Truss EXPERTS
                  </div>
                </div>
              </footer>
            </SidebarInset>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
