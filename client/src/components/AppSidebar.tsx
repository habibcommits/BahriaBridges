import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Triangle,
  Box,
  FileText,
  BookOpen,
  Layers,
  GitBranch,
  Shield,
  Zap,
  Calculator,
  Wrench,
  Target,
  CheckCircle2,
  Home,
} from "lucide-react";
import { reportSections } from "@/lib/reportData";

const sectionIcons: Record<string, React.ReactNode> = {
  title: <FileText className="h-4 w-4" />,
  introduction: <BookOpen className="h-4 w-4" />,
  identifying: <Target className="h-4 w-4" />,
  understanding: <Layers className="h-4 w-4" />,
  "pratt-howe": <GitBranch className="h-4 w-4" />,
  "not-warren": <Shield className="h-4 w-4" />,
  "structural-behavior": <Zap className="h-4 w-4" />,
  advantages: <CheckCircle2 className="h-4 w-4" />,
  indeterminate: <Calculator className="h-4 w-4" />,
  "analysis-methods": <Wrench className="h-4 w-4" />,
  "joint-analysis": <Calculator className="h-4 w-4" />,
  application: <Target className="h-4 w-4" />,
  conclusion: <CheckCircle2 className="h-4 w-4" />,
};

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/">
          <div className="flex items-center gap-3 hover-elevate rounded-md p-2 -m-2 cursor-pointer" data-testid="link-home">
            <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
              <Triangle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-semibold">Cross-Braced Truss</h1>
              <p className="text-xs text-muted-foreground">Engineering Report</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>
      
      <Separator />
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/"}>
                  <Link href="/" data-testid="link-3d-viewer">
                    <Box className="h-4 w-4" />
                    <span>3D Viewer</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <Separator />
        
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider">
            Report Sections
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reportSections.map((section) => (
                <SidebarMenuItem key={section.id}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === `/report/${section.id}`}
                  >
                    <Link href={`/report/${section.id}`} data-testid={`link-report-${section.id}`}>
                      {sectionIcons[section.id] || <FileText className="h-4 w-4" />}
                      <span className="flex-1 truncate">{section.shortTitle}</span>
                      <Badge variant="outline" className="font-mono text-[10px] h-5">
                        {section.pageNumber}
                      </Badge>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4">
        <div className="text-xs text-muted-foreground text-center">
          <p>AutoCAD 2026 Model</p>
          <p className="font-mono mt-1">Engineering Mechanics</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
