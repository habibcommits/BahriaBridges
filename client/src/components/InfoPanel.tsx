import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Ruler,
  Layers,
  Triangle,
  ArrowUpDown,
  Shield,
  Zap,
  CheckCircle2,
  Info,
  BookOpen,
} from "lucide-react";

interface SpecItemProps {
  label: string;
  value: string;
  unit?: string;
}

function SpecItem({ label, value, unit }: SpecItemProps) {
  return (
    <div className="flex justify-between items-center py-1.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-mono text-sm">
        {value}
        {unit && <span className="text-muted-foreground ml-1">{unit}</span>}
      </span>
    </div>
  );
}

interface MemberBadgeProps {
  name: string;
  type: "tension" | "compression" | "neutral";
}

function MemberBadge({ name, type }: MemberBadgeProps) {
  const variants = {
    tension: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    compression: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    neutral: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  };

  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-xs ${variants[type]}`}>
      <span className="font-medium">{name}</span>
      <span className="opacity-70 capitalize">{type}</span>
    </div>
  );
}

export function InfoPanel() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Triangle className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Cross-Braced Truss</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            X-Braced structural analysis model
          </p>
        </div>

        <Card>
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Ruler className="h-3.5 w-3.5" />
              Specifications
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="grid grid-cols-2 gap-x-4">
              <SpecItem label="Top Panels" value="6" />
              <SpecItem label="Bottom Panels" value="8" />
              <SpecItem label="Top Joints" value="7" />
              <SpecItem label="Bottom Joints" value="9" />
              <SpecItem label="Height" value="1.5" unit="m" />
              <SpecItem label="Length" value="9.6" unit="m" />
              <SpecItem label="Width" value="1.0" unit="m" />
              <SpecItem label="Total Joints" value="32" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" />
              Member Types
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="flex flex-wrap gap-2">
              <MemberBadge name="Top Chord" type="compression" />
              <MemberBadge name="Bottom Chord" type="tension" />
              <MemberBadge name="Verticals" type="compression" />
              <MemberBadge name="X-Braces" type="neutral" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Shield className="h-3.5 w-3.5" />
              Structural Advantages
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0 space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span className="text-sm">Extremely high stiffness against lateral and torsional deformation</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span className="text-sm">High redundancy - if one diagonal fails, the second can carry load</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span className="text-sm">Excellent for heavy and dynamic loads including vibrations</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span className="text-sm">Cost-effective with simple straight members</span>
            </div>
          </CardContent>
        </Card>

        <Separator />

        <Accordion type="single" collapsible className="space-y-2" defaultValue="overview">
          <AccordionItem value="overview" className="border rounded-md px-4">
            <AccordionTrigger className="py-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4" />
                Truss Overview
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  A Cross-Braced Truss is formed by vertical posts with two diagonal 
                  members crossing each other, creating an "X" shape inside each rectangular 
                  frame. This design converts rectangular panels into rigid structural units 
                  by resisting both shear forces and lateral deformation.
                </p>
                <p className="text-muted-foreground mt-2">
                  <strong>What the X does structurally:</strong> One diagonal carries tension 
                  while the other carries compression. Under load, they switch roles depending 
                  on direction. This dual action makes the system more stable than single-diagonal bracing.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="classification" className="border rounded-md px-4">
            <AccordionTrigger className="py-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4" />
                Pratt & Howe Relation
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  The Cross-Braced Truss is conceptually a combination of:
                </p>
                <ul className="text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                  <li><strong>Pratt Truss:</strong> Diagonals slope down toward center (tension in diagonals)</li>
                  <li><strong>Howe Truss:</strong> Diagonals slope up toward center (compression in diagonals)</li>
                </ul>
                <p className="text-muted-foreground mt-2">
                  Because this truss contains both diagonal orientations, it behaves like 
                  Pratt and Howe combined, making it exceptionally strong under varying load conditions.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="behavior" className="border rounded-md px-4">
            <AccordionTrigger className="py-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Structural Behavior
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  Cross-bracing provides significant structural benefits:
                </p>
                <div className="mt-3 space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Shear Resistance</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      Rectangular frames deform into parallelograms under load. X-bracing prevents this, locking the shape.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Torsion Resistance</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      The truss resists twisting forces because diagonal pairs stabilize rotation.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Load Distribution</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      Loads are shared between tension and compression members, leading to efficient load paths.
                    </p>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="analysis" className="border rounded-md px-4">
            <AccordionTrigger className="py-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Analysis Methods
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  Two major engineering methods to analyze this truss:
                </p>
                <div className="mt-3 space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Method of Joints</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      Solve forces at each joint using ΣFx = 0 and ΣFy = 0. Best for small or simple trusses.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">Method of Sections</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      A "cut" is made through the truss and selected members are solved using ΣFx = 0, ΣFy = 0, and ΣM = 0. Particularly efficient for X-bracing.
                    </p>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="applications" className="border rounded-md px-4">
            <AccordionTrigger className="py-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Applications
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  This design is ideal for engineering projects because:
                </p>
                <ul className="text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                  <li>Great resistance against bending and twisting</li>
                  <li>Can carry larger loads through efficient force redistribution</li>
                  <li>Works well with various materials (steel, wood, bamboo)</li>
                  <li>Failure is predictable and slow - safe for load testing</li>
                  <li>Performs better than simple Warren or Pratt trusses</li>
                </ul>
                <p className="text-muted-foreground mt-3">
                  Cross-bracing is widely used in seismic zones and bridges carrying variable loads.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Card className="bg-primary/5 border-primary/10">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <Badge variant="outline" className="shrink-0 h-6">CAD</Badge>
              <p className="text-xs text-muted-foreground">
                This 3D visualization is generated from AutoCAD 2026 model specifications. 
                The cross-braced truss demonstrates excellent structural choice for engineering 
                mechanics projects.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
