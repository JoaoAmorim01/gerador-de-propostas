import React, { useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { proposalSchema, ProposalFormData } from "@/lib/schemas";
import { Service, ServiceRow } from "@/types";
import { Trash2 } from "lucide-react";

interface DashboardPageProps {
  services: Service[];
  urgencyFee: boolean;
  setUrgencyFee: (value: boolean) => void;
  proposalTotal: number;
  formatCurrency: (value: number) => string;
  onSaveProposal: (data: ProposalFormData) => void;
}

export function DashboardPage({
  services,
  urgencyFee,
  setUrgencyFee,
  proposalTotal,
  formatCurrency,
  onSaveProposal,
}: DashboardPageProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ProposalFormData>({
    resolver: zodResolver(proposalSchema),
    defaultValues: {
      clientName: "",
      companyName: "",
      validityDate: "",
      services: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "services",
    keyName: "key", // Use 'key' como o nome da chave
  });

  const watchedServices = watch("services");

  // Efeito para buscar finalidades quando um serviço é selecionado
  useEffect(() => {
    watchedServices.forEach((serviceRow, index) => {
      if (serviceRow.serviceId && (!serviceRow.availablePurposes || serviceRow.availablePurposes.length === 0)) {
        const fetchPurposes = async () => {
          try {
            const response = await fetch(`/api/purposes/${serviceRow.serviceId}`);
            const purposesData = await response.json();
            setValue(`services.${index}.availablePurposes`, purposesData);
          } catch (error) {
            console.error("Erro ao buscar finalidades:", error);
          }
        };
        fetchPurposes();
      }
    });
  }, [watchedServices, setValue]);

  const onSubmit = (data: ProposalFormData) => onSaveProposal(data);

  const setValidityDate = (days: number) => {
    const today = new Date();
    today.setDate(today.getDate() + days);
    // Formata a data para YYYY-MM-DD, que é o formato esperado pelo input type="date"
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    setValue("validityDate", `${year}-${month}-${day}`);
  };

  return (
    <section>
      <h1 className="font-bebas text-5xl uppercase tracking-wider">
        Gerador de Propostas
      </h1>
      <p className="mt-2 text-lg text-text-dark/80">
        Preencha os campos abaixo para criar uma nova proposta comercial.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-10 space-y-12 rounded-lg border-4 border-text-dark bg-card-papiro p-8 shadow-lg"
      >
        {/* Detalhes do Cliente */}
        <div>
          <h2 className="font-bebas text-3xl uppercase tracking-wider">
            Detalhes do Cliente
          </h2>
          {errors.clientName && <p className="mt-2 text-sm text-red-600">{errors.clientName.message}</p>}
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-3">
            <div>
              <Label htmlFor="clientName">Nome do Cliente</Label>
              <Input
                id="clientName"
                type="text"
                placeholder="Ex: João da Silva"
                {...register("clientName")}
              />
            </div>
            <div>
              <Label htmlFor="companyName">Nome da Empresa</Label>
              <Input
                id="companyName"
                type="text"
                placeholder="Ex: Silva & Filhos Ltda."
                {...register("companyName")}
              />
            </div>
            <div>
              <Label htmlFor="validityDate">Data de Validade</Label>
              <Input
                id="validityDate"
                type="date"
                {...register("validityDate")}
              />
              {errors.validityDate && <p className="text-sm text-red-600">{errors.validityDate.message}</p>}
              <div className="mt-2 flex gap-2">
                <Button type="button" variant="outline" className="h-8 w-auto px-3 text-sm" onClick={() => setValidityDate(10)}>
                  10 dias
                </Button>
                <Button type="button" variant="outline" className="h-8 w-auto px-3 text-sm" onClick={() => setValidityDate(30)}>
                  30 dias
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Serviços da Proposta */}
        <div>
          <h2 className="font-bebas text-3xl uppercase tracking-wider">
            Serviços
          </h2>
          {errors.services?.root && <p className="mt-2 text-sm text-red-600">{errors.services.root.message}</p>}
          <div className="mt-6 space-y-6">
            {fields.map((field, index) => (
              <div
                key={field.key}
                className="grid grid-cols-1 items-end gap-x-4 gap-y-6 sm:grid-cols-[1fr_1fr_auto_auto_auto] md:gap-x-6"
              >
                <div className="sm:col-span-2 md:col-span-1">
                  <Label>Serviço</Label>
                  <Controller
                    control={control}
                    name={`services.${index}.serviceId`}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((s) => (
                            <SelectItem key={s.id} value={s.id.toString()}>
                              {s.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.services?.[index]?.serviceId && <p className="text-sm text-red-600">{errors.services[index]?.serviceId?.message}</p>}
                </div>
                <div className="sm:col-span-2 md:col-span-1">
                  <Label>Finalidade</Label>
                  <Controller
                    control={control}
                    name={`services.${index}.purposeId`}
                    render={({ field }) => (
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          const service = services.find(s => s.id.toString() === watchedServices[index].serviceId);
                          const purpose = service?.purposes.find(p => p.id.toString() === value);
                          if (purpose) {
                            setValue(`services.${index}.value`, purpose.default_price);
                          }
                        }}
                        value={field.value}
                        disabled={!watchedServices[index]?.serviceId}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a finalidade" />
                        </SelectTrigger>
                        <SelectContent>
                          {watchedServices[index]?.availablePurposes?.map((p: any) => (
                            <SelectItem key={p.id} value={p.id.toString()}>
                              {p.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.services?.[index]?.purposeId && <p className="text-sm text-red-600">{errors.services[index]?.purposeId?.message}</p>}
                </div>
                <div className="w-full sm:w-32">
                  <Label>Valor (R$)</Label>
                  <Input
                    type="number"
                    {...register(`services.${index}.value`, { valueAsNumber: true })}
                  />
                  {errors.services?.[index]?.value && <p className="text-sm text-red-600">{errors.services[index]?.value?.message}</p>}
                </div>
                <div className="w-full sm:w-28">
                  <Label>Desc. (%)</Label>
                  <Input
                    type="number"
                    {...register(`services.${index}.discount`, { valueAsNumber: true })}
                  />
                  {errors.services?.[index]?.discount && <p className="text-sm text-red-600">{errors.services[index]?.discount?.message}</p>}
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  type="button"
                  onClick={() => remove(index)}
                  aria-label="Remover serviço"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button
              className="w-auto"
              type="button"
              onClick={() =>
                append({
                  key: Date.now(),
                  serviceId: "",
                  purposeId: "",
                  value: 0,
                  discount: 0,
                  availablePurposes: [],
                })
              }
            >
              Adicionar Serviço
            </Button>
            <Button
              className="w-auto"
              type="button"
              variant="outline"
              onClick={() => reset()}
            >
              Limpar Formulário
            </Button>
          </div>
        </div>

        {/* Total e Opções */}
        <div className="mt-12 flex flex-col items-end gap-6 border-t-4 border-text-dark/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="urgencyFee"
              checked={urgencyFee}
              onCheckedChange={setUrgencyFee}
            />
            <Label
              htmlFor="urgencyFee"
              className="cursor-pointer text-base font-medium"
            >
              Adicionar taxa de urgência (20%)
            </Label>
          </div>
          <div className="text-right">
            <p className="font-bebas text-2xl uppercase">Total da Proposta:</p>
            <p className="font-sans text-4xl font-bold text-text-dark">
              {formatCurrency(proposalTotal)}
            </p>
          </div>
          <div>
            <Button type="submit" className="w-auto px-8">Gerar Proposta</Button>
          </div>
        </div>
      </form>
    </section>
  );
}