import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const prospetti = pgTable("prospetti", {
  id: serial("id").primaryKey(),
  nomeProf: text("nome_prof").notNull(),
  classiStandard: integer("classi_standard").notNull(),
  classiPrime: integer("classi_prime").notNull(),
  classiQuinte: integer("classi_quinte").notNull(),
  studentiDsa: integer("studenti_dsa").notNull().default(0),
  oreStandard: integer("ore_standard").notNull(),
  orePrime: integer("ore_prime").notNull(),
  oreQuinte: integer("ore_quinte").notNull(),
  oreTotali: integer("ore_totali").notNull(),
});

export const insertProspettoSchema = createInsertSchema(prospetti).omit({ id: true });
export type InsertProspetto = z.infer<typeof insertProspettoSchema>;
export type Prospetto = typeof prospetti.$inferSelect;

export const prospettoSchema = z.object({
  nomeProf: z.string().min(1, "Nome professore richiesto"),
  classiStandard: z.number().min(0, "Numero non valido"),
  classiPrime: z.number().min(0, "Numero non valido"),
  classiQuinte: z.number().min(0, "Numero non valido"),
  studentiDsa: z.number().min(0, "Numero non valido"),
});

export type ProspettoInput = z.infer<typeof prospettoSchema>;

export interface ProspettoResult extends ProspettoInput {
  oreTotali: number;
  oreStandard: number;
  orePrime: number;
  oreQuinte: number;
  studentiDsa: number;
}
