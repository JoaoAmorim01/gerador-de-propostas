"use client";

import React, { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Service, Purpose } from "@/types";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import { serviceSchema, ServiceFormData } from "@/lib/schemas";
import { Trash2, PlusCircle } from "lucide-react";

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: Omit<Service, "id"> | Service) => void;
  service: Service | null;
}

export function ServiceModal({
  isOpen,
  onClose,
  onSave,
  service,
}: ServiceModalProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "purposes",
  });

  useEffect(() => {
    if (isOpen) {
      if (service) {
        reset({
          id: service.id,
          name: service.name,
          purposes: service.purposes.length > 0 ? service.purposes : [{ name: "", default_price: 0 }],
        });
      } else {
        reset({
          name: "",
          purposes: [{ name: "", default_price: 0 }],
        });
      }
    }
  }, [service, isOpen]);

  if (!isOpen) return null;

  const onSubmit = (data: ServiceFormData) => {
    const finalData = {
      ...data,
      purposes: data.purposes.filter(p => p.name), // Only save purposes with a name
    }
    onSave(finalData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-lg border-4 border-text-dark bg-card-papiro p-8 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-bebas text-3xl uppercase tracking-wider">
          {service ? "Editar Serviço" : "Novo Serviço"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
          <div>
            <Label htmlFor="serviceName">Nome do Serviço</Label>
            <Input id="serviceName" {...register("name")} />
            {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <Label>Finalidades</Label>
            {errors.purposes?.root && <p className="mt-2 text-sm text-red-600">{errors.purposes.root.message}</p>}
            <div className="mt-2 space-y-4">
              {fields.map((field, index) => (
                <div key={index} className="grid grid-cols-[1fr_auto_auto] items-end gap-4">
                  <div>
                    <Input
                      placeholder="Nome da finalidade"
                      {...register(`purposes.${index}.name`)}
                    />
                    {errors.purposes?.[index]?.name && <p className="text-sm text-red-600">{errors.purposes[index]?.name?.message}</p>}
                  </div>
                  <div>
                    <Input
                      type="number"
                      placeholder="Valor Padrão"
                      className="w-32"
                      {...register(`purposes.${index}.default_price`, { valueAsNumber: true })}
                    />
                    {errors.purposes?.[index]?.default_price && <p className="text-sm text-red-600">{errors.purposes[index]?.default_price?.message}</p>}
                  </div>
                  <Button size="icon" variant="destructive" type="button" onClick={() => remove(index)} disabled={fields.length <= 1}>
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" type="button" className="mt-4" onClick={() => append({ name: "", default_price: 0 })}>
              <PlusCircle className="mr-2 h-5 w-5" />
              Adicionar Finalidade
            </Button>
          </div>

          <div className="mt-8 flex justify-end gap-4">
            <Button variant="outline" type="button" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </div>
    </div>
  );
}