import { useState, useEffect } from "react";
import { TrussViewer3D } from "@/components/TrussViewer3D";
import { InfoPanel } from "@/components/InfoPanel";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { 
  PanelRightClose, 
  PanelRightOpen, 
  FileText,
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
    <div className="flex flex-col h-full bg-background" data-testid="container-home">
      <div className="flex items-center justify-between h-10 px-4 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">3D CAD Viewer</span>
        </div>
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
              <span className="hidden md:inline">Hide Info</span>
            </>
          ) : (
            <>
              <PanelRightOpen className="h-4 w-4" />
              <span className="hidden md:inline">Show Info</span>
            </>
          )}
        </Button>
      </div>

      <main className="flex-1 flex overflow-hidden relative">
        <div
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isPanelOpen && !isMobile ? "lg:mr-[380px]" : ""
          }`}
        >
          <div className="h-full p-2 sm:p-4">
            <TrussViewer3D onScreenshot={handleScreenshot} />
          </div>
        </div>

        {isPanelOpen && (
          <aside
            className={`${
              isMobile 
                ? "absolute inset-0 z-20 bg-background" 
                : "fixed right-0 top-[calc(3rem+2.5rem)] bottom-0 w-[380px]"
            } border-l bg-background overflow-hidden`}
            data-testid="panel-info"
          >
            {isMobile && (
              <div className="flex items-center justify-between p-4 border-b">
                <span className="font-medium">Truss Information</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsPanelOpen(false)}
                  data-testid="button-close-panel"
                >
                  <PanelRightClose className="h-4 w-4" />
                </Button>
              </div>
            )}
            <InfoPanel />
          </aside>
        )}
      </main>

      <footer className="h-8 px-4 border-t bg-muted/30 flex items-center justify-between text-xs text-muted-foreground shrink-0">
        <span className="font-mono">AutoCAD 2026 Model</span>
        <span>X-Braced Truss | 8 Panels</span>
      </footer>
    </div>
  );
}
