import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ProspettoResult } from "@shared/schema";
import { Clock } from "lucide-react";

interface ResultsCardProps {
  result: ProspettoResult;
}

export function ResultsCard({ result }: ResultsCardProps) {
  return (
    <Card className="border-2" data-testid="card-results">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Prospetto Ore - {result.nomeProf}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between py-2 border-b">
            <span className="text-muted-foreground">
              Classi Standard ({result.classiStandard}) × 5
            </span>
            <span className="font-medium" data-testid="text-ore-standard">
              {result.oreStandard} ore
            </span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="text-muted-foreground">
              Classi Prime ({result.classiPrime}) × 1
            </span>
            <span className="font-medium" data-testid="text-ore-prime">
              {result.orePrime} ore
            </span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="text-muted-foreground">
              Classi Quinte ({result.classiQuinte}) × 1
            </span>
            <span className="font-medium" data-testid="text-ore-quinte">
              {result.oreQuinte} ore
            </span>
          </div>
          {result.studentiDsa > 0 && (
            <div className="flex justify-between py-2 border-b">
              <span className="text-muted-foreground">
                Studenti con DSA
              </span>
              <span className="font-medium" data-testid="text-studenti-dsa">
                {result.studentiDsa}
              </span>
            </div>
          )}
        </div>

        <div className="bg-primary/10 rounded-md p-4 mt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Totale Ore Preventivate</span>
            <span className="text-3xl font-bold text-primary" data-testid="text-ore-totali">
              {result.oreTotali}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
