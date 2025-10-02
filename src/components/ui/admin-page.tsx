"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Service } from "@/types";
import { ServiceModal } from "./ServiceModal";
import { Edit, Trash2 } from "lucide-react";
import { ConfirmationModal } from "./ConfirmationModal";
import toast from "react-hot-toast";

interface AdminPageProps {
  services: Service[];
  onDataChanged: () => void;
  formatCurrency: (value: number) => string;
}

export function AdminPage({
  services,
  onDataChanged,
  formatCurrency,
}: AdminPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [deletingServiceId, setDeletingServiceId] = useState<number | null>(null);

  const handleOpenModal = (service: Service | null) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingService(null);
  };

  const handleSaveService = async (serviceData: Service | Omit<Service, "id">) => {
    const isEditing = "id" in serviceData;
    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `/api/services/${serviceData.id}` : "/api/services";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(serviceData),
      });
      if (!response.ok) throw new Error("Falha ao salvar o serviço.");
      onDataChanged();
      handleCloseModal();
      toast.success("Serviço salvo com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Falha ao salvar o serviço.");
    }
  };

  const handleDeleteService = async (serviceId: number) => {
    if (deletingServiceId === null) return;
    try {
      const response = await fetch(`/api/services/${deletingServiceId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Falha ao excluir o serviço.");
      onDataChanged();
      toast.success("Serviço excluído com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Falha ao excluir o serviço.");
    } finally {
      cancelDeleteService();
    }
  };

  const promptDeleteService = (id: number) => {
    setDeletingServiceId(id);
    setIsConfirmModalOpen(true);
  };

  const cancelDeleteService = () => {
    setDeletingServiceId(null);
    setIsConfirmModalOpen(false);
  };


  return (
    <section>
      <h1 className="font-bebas text-5xl uppercase tracking-wider">
        Painel Administrativo
      </h1>
      <p className="mt-2 text-lg text-text-dark/80">
        Gerencie os serviços, finalidades e valores.
      </p>

      <div className="mt-10 rounded-lg border-4 border-text-dark bg-card-papiro p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="font-bebas text-3xl uppercase tracking-wider">
            Serviços Cadastrados
          </h2>
          <Button onClick={() => handleOpenModal(null)}>Novo Serviço</Button>
        </div>

        <div className="mt-6 overflow-x-auto">
          {services.length > 0 ? (
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b-2 border-text-dark/20 font-bebas text-2xl uppercase tracking-wider">
                  <th className="p-4">Nome do Serviço</th>
                  <th className="p-4">Finalidades</th>
                  <th className="p-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-text-dark/10">
                    <td className="p-4 font-semibold">{service.name}</td>
                    <td className="p-4">{service.purposes.length}</td>
                    <td className="flex justify-end gap-2 p-4">
                      <Button size="icon" variant="outline" onClick={() => handleOpenModal(service)}>
                        <Edit className="h-5 w-5" />
                      </Button>
                      <Button size="icon" variant="destructive" onClick={() => promptDeleteService(service.id)}>
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-text-dark/70">Nenhum serviço cadastrado.</p>
          )}
        </div>
      </div>
      <ServiceModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={handleSaveService} service={editingService} />
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={cancelDeleteService}
        onConfirm={() => handleDeleteService(deletingServiceId!)}
        title="Confirmar Exclusão de Serviço"
        message="Tem certeza que deseja excluir este serviço? Todas as suas finalidades também serão removidas."
      />
    </section>
  );
}