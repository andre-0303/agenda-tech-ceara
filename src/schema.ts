import { z } from "zod";

export const MESES = [
  "janeiro",
  "fevereiro",
  "marco",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
] as const;

const DIA_DO_MES_REGEX = /^(0?[1-9]|[12]\d|3[01])$/;

const TextoObrigatorioSchema = z.string().trim().min(1);

const CidadeSchema = TextoObrigatorioSchema;

export const TipoEventoSchema = z.enum(["presencial", "online", "híbrido"]);

export const DiaDoMesSchema = z
  .string()
  .regex(DIA_DO_MES_REGEX, "Cada dia precisa estar entre 1 e 31.");

const EventoBaseSchema = z.object({
  nome: TextoObrigatorioSchema,
  url: z.url(),
  cidade: CidadeSchema.optional(),
  tipo: TipoEventoSchema,
  comunidade: TextoObrigatorioSchema.optional(),
});

export const EventoSchema = EventoBaseSchema.extend({
  data: z
    .array(DiaDoMesSchema)
    .min(1, "Eventos com data precisam informar ao menos um dia."),
}).superRefine((evento, context) => {
  if (evento.tipo !== "online" && !evento.cidade) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["cidade"],
      message: "Cidade é obrigatória para eventos presenciais ou híbridos.",
    });
  }
});

export const EventoTbaSchema = EventoBaseSchema.superRefine(
  (evento, context) => {
    if (evento.tipo !== "online" && !evento.cidade) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cidade"],
        message: "Cidade é obrigatória para eventos presenciais ou híbridos.",
      });
    }
  },
);

export const MesSchema = z.object({
  mes: z.enum(MESES),
  arquivado: z.boolean(),
  eventos: z.array(EventoSchema),
});

export const AnoSchema = z.object({
  ano: z.int().min(2000),
  arquivado: z.boolean(),
  meses: z.array(MesSchema),
});

export const DatabaseSchema = z.object({
  eventos: z.array(AnoSchema),
  tba: z.array(EventoTbaSchema),
});

export type TipoEvento = z.infer<typeof TipoEventoSchema>;
export type Evento = z.infer<typeof EventoSchema>;
export type EventoTba = z.infer<typeof EventoTbaSchema>;
export type Mes = z.infer<typeof MesSchema>;
export type Ano = z.infer<typeof AnoSchema>;
export type Database = z.infer<typeof DatabaseSchema>;

export function parseDatabase(input: unknown): Database {
  return DatabaseSchema.parse(input);
}
