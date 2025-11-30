import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Info, CheckCircle2, AlertTriangle, Calculator, Image } from "lucide-react";
import type { ReportSection, ReportContent as ReportContentType } from "@/lib/reportData";

interface ReportContentProps {
  section: ReportSection;
}

function ContentBlock({ content }: { content: ReportContentType }) {
  switch (content.type) {
    case "heading":
      return (
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-heading">
          {content.text}
        </h1>
      );
    case "subheading":
      return (
        <h2 className="text-lg md:text-xl font-semibold text-foreground mt-6 mb-3" data-testid="text-subheading">
          {content.text}
        </h2>
      );
    case "paragraph":
      return (
        <p className="text-base text-muted-foreground leading-relaxed mb-4" data-testid="text-paragraph">
          {content.text}
        </p>
      );
    case "list":
      return (
        <ul className="list-disc list-inside space-y-2 mb-4 ml-4" data-testid="list-items">
          {content.items?.map((item, index) => (
            <li key={index} className="text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      );
    case "visual":
      return (
        <div className="flex items-center justify-center gap-2 my-6 p-8 bg-muted/50 rounded-lg border border-muted-foreground/20" data-testid="visual-placeholder">
          <Image className="h-5 w-5 text-muted-foreground" />
          <p className="text-sm text-muted-foreground italic">{content.text}</p>
        </div>
      );
    case "image":
      return (
        <div className="my-6" data-testid="image">
          {content.src && (
            <img src={`/attached_assets/${content.src}`} alt={content.alt || ""} className="w-full rounded-lg" />
          )}
          {content.caption && (
            <p className="text-sm text-muted-foreground italic mt-2 text-center">{content.caption}</p>
          )}
        </div>
      );
    case "callout":
      const variants = {
        info: {
          bg: "bg-blue-500/10 dark:bg-blue-500/20",
          border: "border-blue-500/30",
          icon: <Info className="h-5 w-5 text-blue-500" />,
        },
        success: {
          bg: "bg-green-500/10 dark:bg-green-500/20",
          border: "border-green-500/30",
          icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
        },
        warning: {
          bg: "bg-amber-500/10 dark:bg-amber-500/20",
          border: "border-amber-500/30",
          icon: <AlertTriangle className="h-5 w-5 text-amber-500" />,
        },
      };
      const variant = variants[content.variant || "info"];
      return (
        <div
          className={`flex items-start gap-3 p-4 rounded-md border ${variant.bg} ${variant.border} my-4`}
          data-testid="callout"
        >
          {variant.icon}
          <p className="text-sm font-medium text-foreground">{content.text}</p>
        </div>
      );
    case "formula":
      return (
        <div className="flex items-center gap-2 my-2 ml-4" data-testid="formula">
          <Calculator className="h-4 w-4 text-primary" />
          <code className="font-mono text-sm bg-muted px-2 py-1 rounded">
            {content.text}
          </code>
        </div>
      );
    default:
      return null;
  }
}

export function ReportContent({ section }: ReportContentProps) {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Badge variant="secondary" className="font-mono">
            Page {section.pageNumber}
          </Badge>
          <span className="text-sm text-muted-foreground">of 13</span>
        </div>
        
        <Card>
          <CardContent className="p-6 md:p-8">
            {section.content.map((content, index) => (
              <ContentBlock key={index} content={content} />
            ))}
          </CardContent>
        </Card>
        
        <Separator className="my-8" />
        
        <div className="text-center text-sm text-muted-foreground">
          <p>Cross-Braced (X-Braced) Truss — Structural Analysis Report</p>
          <p className="font-mono mt-1">Engineering Mechanics Project</p>
        </div>
      </div>
    </ScrollArea>
  );
}
