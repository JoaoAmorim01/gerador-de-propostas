import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido."),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
});

const serviceRowSchema = z.object({
  key: z.number(),
  serviceId: z.string().min(1, "Selecione um serviço."),
  purposeId: z.string().min(1, "Selecione uma finalidade."),
  value: z.number().min(0, "O valor não pode ser negativo."),
  discount: z.number().min(0, "O desconto não pode ser negativo.").max(100, "O desconto não pode exceder 100%."),
  availablePurposes: z.any().array().optional(),
});

export const proposalSchema = z.object({
  clientName: z.string().min(3, "O nome do cliente é obrigatório."),
  companyName: z.string().optional(),
  validityDate: z.string().optional(),
  services: z.array(serviceRowSchema).min(1, "Adicione pelo menos um serviço à proposta."),
});

const purposeSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "O nome da finalidade é obrigatório."),
  default_price: z.number().min(0, "O preço não pode ser negativo."),
});

export const serviceSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(3, "O nome do serviço é obrigatório."),
  purposes: z.array(purposeSchema).min(1, "Adicione pelo menos uma finalidade."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type ProposalFormData = z.infer<typeof proposalSchema>;
export type ServiceFormData = z.infer<typeof serviceSchema>;