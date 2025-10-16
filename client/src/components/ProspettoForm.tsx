import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { prospettoSchema, type Prospetto } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calculator, RotateCcw } from "lucide-react";

interface ProspettoFormProps {
  onSubmit: (data: Prospetto) => void;
}

export function ProspettoForm({ onSubmit }: ProspettoFormProps) {
  const form = useForm<Prospetto>({
    resolver: zodResolver(prospettoSchema),
    defaultValues: {
      nomeProf: "",
      classiStandard: 0,
      classiPrime: 0,
      classiQuinte: 0,
      studentiDsa: 0,
    },
  });

  const handleReset = () => {
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="nomeProf"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium uppercase tracking-wide">
                Nome Professore
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Inserisci nome professore"
                  {...field}
                  data-testid="input-nome-prof"
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="classiStandard"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium uppercase tracking-wide">
                Numero Classi Standard
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  data-testid="input-classi-standard"
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="classiPrime"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium uppercase tracking-wide">
                Numero Classi Prime
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  data-testid="input-classi-prime"
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="classiQuinte"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium uppercase tracking-wide">
                Numero Classi Quinte
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  data-testid="input-classi-quinte"
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="studentiDsa"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium uppercase tracking-wide">
                Studenti con DSA
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  data-testid="input-studenti-dsa"
                  className="h-10"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            className="flex-1"
            data-testid="button-calcola"
          >
            <Calculator className="mr-2 h-4 w-4" />
            Calcola
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            data-testid="button-reset"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  );
}
