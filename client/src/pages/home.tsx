import { useState, useEffect } from "react";
import { TrussViewer3D } from "@/components/TrussViewer3D";
import { InfoPanel } from "@/components/InfoPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Triangle, 
  PanelRightClose, 
  PanelRightOpen, 
  FileText,
  ExternalLink,
  Menu,
} from "lucide-react";

export default function Home() {
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsPanelOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleScreenshot = () => {
    toast({
      title: "Screenshot saved",
      description: "The 3D view has been saved to your downloads.",
    });
  };

  return (
    <div className="flex flex-col h-screen bg-background" data-testid="container-home">
      <header className="flex items-center justify-between h-14 px-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
              <Triangle className="h-4 w-4 text-primary" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-semibold leading-none">Cross-Braced Truss</h1>
              <p className="text-xs text-muted-foreground mt-0.5">3D CAD Analysis</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isMobile && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() => setIsPanelOpen(!isPanelOpen)}
                data-testid="button-toggle-panel"
              >
                {isPanelOpen ? (
                  <>
                    <PanelRightClose className="h-4 w-4" />
                    <span className="hidden md:inline">Hide Panel</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="h-4 w-4" />
                    <span className="hidden md:inline">Show Panel</span>
                  </>
                )}
              </Button>
              <Separator orientation="vertical" className="h-6" />
            </>
          )}
          
          <ThemeToggle />
          
          {isMobile && (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] p-0">
                <InfoPanel />
              </SheetContent>
            </Sheet>
          )}
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <div
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isPanelOpen && !isMobile ? "lg:mr-[380px]" : ""
          }`}
        >
          <div className="h-full p-2 sm:p-4">
            <TrussViewer3D onScreenshot={handleScreenshot} />
          </div>
        </div>

        {!isMobile && isPanelOpen && (
          <aside
            className="fixed right-0 top-14 bottom-0 w-[380px] border-l bg-background overflow-hidden"
            data-testid="panel-info"
          >
            <InfoPanel />
          </aside>
        )}
      </main>

      <footer className="h-10 px-4 border-t bg-background/95 backdrop-blur flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span className="font-mono">AutoCAD 2026 Model</span>
          <Separator orientation="vertical" className="h-4" />
          <span>Engineering Mechanics Project</span>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="h-3 w-3" />
          <span>Cross-Braced (X-Braced) Truss</span>
        </div>
      </footer>
    </div>
  );
}
