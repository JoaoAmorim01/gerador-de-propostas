"use client";

import React, { useState, useMemo, useEffect } from "react";
import { DashboardPage } from "@/components/ui/dashboard-page";
import { ProposalFormData } from "@/lib/schemas";
import toast from "react-hot-toast";
import { Service, ServiceRow } from "@/types";

// --- Nova Estrutura para uma Linha de Serviço ---
const createNewServiceRow = (): ServiceRow => ({
  key: Math.random(), // Chave única para ajudar o React a renderizar listas
  serviceId: "",
  purposeId: "",
  value: 0,
  discount: 0,
  availablePurposes: [], // Armazena as finalidades carregadas para esta linha
});

// --- Componente Principal da Aplicação ---
export default function IntelligentProposalApp() {
  const [services, setServices] = useState<Service[]>([]);
  const [currentProposal, setCurrentProposal] = useState({
    clientName: "",
    companyName: "",
    services: [createNewServiceRow()], // Usa a nova estrutura
  });
  const [urgencyFee, setUrgencyFee] = useState(false); // Estado para a taxa de urgência

  // Busca a lista principal de serviços da API quando o componente é montado
  const fetchAllData = async () => {
    try {
      const servicesResponse = await fetch("/api/services");
      const servicesData = await servicesResponse.json();

      // Para cada serviço, busca as suas finalidades associadas
      const servicesWithPurposes = await Promise.all(
        servicesData.map(async (service: any) => {
          const purposesResponse = await fetch(`/api/purposes/${service.id}`);
          const purposesData = await purposesResponse.json();
          return { ...service, purposes: purposesData }; // Adiciona a lista de finalidades ao objeto do serviço
        }),
      );

      setServices(servicesWithPurposes);
    } catch (error) {
      console.error("Erro ao buscar serviços e finalidades:", error);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Cálculo de total atualizado para incluir a taxa de urgência
  const proposalTotal = useMemo(() => {
    const servicesTotal = currentProposal.services.reduce((total, s) => {
      const value = parseFloat(s.value as any) || 0;
      const discount = parseFloat(s.discount as any) || 0;
      const rowTotal = value * (1 - discount / 100);
      return total + rowTotal;
    }, 0);

    // Adiciona 20% de taxa de urgência se a checkbox estiver marcada
    return urgencyFee ? servicesTotal * 1.2 : servicesTotal;
  }, [currentProposal.services, urgencyFee]);

  const handleSaveProposal = (data: ProposalFormData) => {
    const newHistoryItem = {
      id: Date.now(), // ID simples para o mock
      clientName: data.clientName,
      total: proposalTotal,
      status: "Enviada" as const,
      date: new Date().toISOString().split("T")[0], // Data de hoje
      // Você pode adicionar os detalhes completos da proposta aqui se precisar
      // proposalDetails: data,
    };

    // TODO: Salvar no estado global ou fazer uma chamada de API
    // setHistory((prevHistory) => [newHistoryItem, ...prevHistory]);
    toast.success(`Proposta para "${data.clientName}" salva no histórico!`);
  };

  const formatCurrency = (value: number) => {
    if (isNaN(value) || value === null) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <DashboardPage
      services={services}
      urgencyFee={urgencyFee}
      setUrgencyFee={setUrgencyFee}
      proposalTotal={proposalTotal}
      formatCurrency={formatCurrency}
      onSaveProposal={handleSaveProposal}
    />
  );
}