import { useRoute } from "wouter";
import { ReportContent } from "@/components/ReportContent";
import { reportSections } from "@/lib/reportData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { FileQuestion, ArrowLeft } from "lucide-react";

export default function Report() {
  const [, params] = useRoute("/report/:sectionId");
  const sectionId = params?.sectionId;
  
  const section = reportSections.find((s) => s.id === sectionId);
  
  if (!section) {
    return (
      <div className="h-full flex items-center justify-center p-4" data-testid="container-report-not-found">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <div className="flex justify-center mb-4">
              <FileQuestion className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Section Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The requested report section could not be found.
            </p>
            <Link href="/report/title">
              <Button data-testid="button-go-to-title">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go to Title Page
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="h-full" data-testid={`container-report-${sectionId}`}>
      <ReportContent section={section} />
    </div>
  );
}
