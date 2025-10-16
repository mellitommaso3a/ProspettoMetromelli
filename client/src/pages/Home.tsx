import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ProspettoForm } from "@/components/ProspettoForm";
import { ResultsCard } from "@/components/ResultsCard";
import { PrintView } from "@/components/PrintView";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer, Database } from "lucide-react";
import { type ProspettoInput, type ProspettoResult, type Prospetto, type InsertProspetto } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import logoPath from "@assets/download_1760597321688.png";
import backgroundPath from "@assets/image_1760598632738.png";

export default function Home() {
  const [result, setResult] = useState<ProspettoResult | null>(null);
  const [showDatabase, setShowDatabase] = useState(false);
  const { toast } = useToast();

  const { data: prospetti = [], isLoading } = useQuery<Prospetto[]>({
    queryKey: ["/api/prospetti"],
    enabled: showDatabase,
  });

  const saveMutation = useMutation({
    mutationFn: async (prospetto: InsertProspetto) => {
      return await apiRequest("POST", "/api/prospetti", prospetto);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/prospetti"] });
      toast({
        title: "Salvato!",
        description: "Il prospetto è stato salvato nel database",
      });
    },
  });

  const handleSubmit = (data: ProspettoInput) => {
    const oreStandard = data.classiStandard * 5;
    const orePrime = data.classiPrime * 1;
    const oreQuinte = data.classiQuinte * 1;
    const oreTotali = oreStandard + orePrime + oreQuinte;

    const prospettoResult: ProspettoResult = {
      ...data,
      oreStandard,
      orePrime,
      oreQuinte,
      oreTotali,
      studentiDsa: data.studentiDsa,
    };

    setResult(prospettoResult);

    const prospettoToSave: InsertProspetto = {
      nomeProf: data.nomeProf,
      classiStandard: data.classiStandard,
      classiPrime: data.classiPrime,
      classiQuinte: data.classiQuinte,
      studentiDsa: data.studentiDsa,
      oreStandard,
      orePrime,
      oreQuinte,
      oreTotali,
    };

    saveMutation.mutate(prospettoToSave);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background relative">
      <div 
        className="fixed inset-0 z-0 opacity-20 dark:opacity-10"
        style={{
          backgroundImage: `url(${backgroundPath})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
      <div className="relative z-10">
        <header className="border-b sticky top-0 bg-background/80 backdrop-blur-sm z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoPath} 
              alt="ISIS Romagnosi" 
              className="h-12 w-auto"
              data-testid="img-logo"
            />
            <h1 className="text-2xl font-display font-bold" data-testid="text-app-title">
              ProspettoMetro
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="text-lg text-muted-foreground">
            Calcola le ore preventivate per i professori in base alla distribuzione delle classi
          </p>
          <Button
            onClick={() => setShowDatabase(!showDatabase)}
            variant="outline"
            data-testid="button-show-database"
          >
            <Database className="mr-2 h-4 w-4" />
            {showDatabase ? "Nascondi Database" : "Mostra Database"}
          </Button>
        </div>

        {showDatabase && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-xl font-display">
                Prospetti Salvati nel Database
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-center text-muted-foreground py-4" data-testid="text-loading">
                  Caricamento...
                </p>
              ) : prospetti.length === 0 ? (
                <p className="text-center text-muted-foreground py-4" data-testid="text-no-data">
                  Nessun prospetto salvato
                </p>
              ) : (
                <div className="space-y-4" data-testid="container-prospetti-list">
                  {prospetti.map((p) => (
                    <Card key={p.id} data-testid={`card-prospetto-${p.id}`}>
                      <CardContent className="pt-6">
                        <div className="grid gap-2">
                          <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-lg" data-testid={`text-nome-${p.id}`}>
                              {p.nomeProf}
                            </h4>
                            <span className="text-sm font-medium text-primary" data-testid={`text-ore-totali-${p.id}`}>
                              {p.oreTotali} ore totali
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                            <div data-testid={`text-standard-${p.id}`}>
                              Classi Standard: {p.classiStandard} ({p.oreStandard}h)
                            </div>
                            <div data-testid={`text-prime-${p.id}`}>
                              Classi Prime: {p.classiPrime} ({p.orePrime}h)
                            </div>
                            <div data-testid={`text-quinte-${p.id}`}>
                              Classi Quinte: {p.classiQuinte} ({p.oreQuinte}h)
                            </div>
                          </div>
                          {p.studentiDsa > 0 && (
                            <div className="text-sm text-muted-foreground mt-1" data-testid={`text-dsa-${p.id}`}>
                              Studenti con DSA: {p.studentiDsa}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-display">
                Inserisci Dati
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProspettoForm onSubmit={handleSubmit} />
            </CardContent>
          </Card>

          <div className="space-y-4">
            {result ? (
              <>
                <ResultsCard result={result} />
                <Button
                  onClick={handlePrint}
                  variant="outline"
                  className="w-full"
                  data-testid="button-stampa"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  Stampa Prospetto
                </Button>
                <PrintView result={result} />
              </>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-12">
                  <p className="text-center text-muted-foreground">
                    Compila il modulo per visualizzare i risultati
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="mt-12 p-6 bg-muted/50 rounded-md">
          <h3 className="font-semibold mb-2">Formula di Calcolo</h3>
          <p className="text-sm text-muted-foreground">
            Ore Totali = (Classi Standard × 5) + (Classi Prime × 1) + (Classi Quinte × 1)
          </p>
        </div>
      </main>

      <footer className="border-t mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6">
          <p className="text-sm text-muted-foreground text-center">
            ProspettoMetro - Strumento per amministratori scolastici
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
