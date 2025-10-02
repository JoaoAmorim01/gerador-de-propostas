// src/app/history/page.tsx
"use client";

import { HistoryPage } from "@/components/ui/history-page";
import { useState } from "react";
import toast from "react-hot-toast";
import { ConfirmationModal } from "@/components/ui/ConfirmationModal";

// --- Dados Iniciais (Mock) ---
const initialHistory = [
  { id: 1, clientName: 'Menopausa Feliz', total: 4000.00, status: 'Aprovada' as const, date: '2025-09-24' },
  { id: 2, clientName: 'Clínica de Estética', total: 3000.00, status: 'Enviada' as const, date: '2025-09-22' },
  { id: 3, clientName: 'Advocacia & Associados', total: 5500.00, status: 'Rejeitada' as const, date: '2025-09-20' },
];

export default function History() {
  const [history, setHistory] = useState<any[]>(initialHistory);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [deletingHistoryId, setDeletingHistoryId] = useState<number | null>(null);

  const handleEditHistory = (id: number) => {
    console.log("Edit history item:", id);
    toast("Funcionalidade de edição a ser implementada.");
  };

  const handleDeleteHistory = () => {
    if (deletingHistoryId === null) return;
    setHistory((prevHistory) => prevHistory.filter((item) => item.id !== deletingHistoryId));
    toast.success("Item do histórico excluído com sucesso!");
    cancelDeleteHistory();
  };

  const promptDeleteHistory = (id: number) => {
    setDeletingHistoryId(id);
    setIsConfirmModalOpen(true);
  };

  const cancelDeleteHistory = () => {
    setDeletingHistoryId(null);
    setIsConfirmModalOpen(false);
  };

  const formatCurrency = (value: number) => {
    if (isNaN(value) || value === null) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  };

  return (
    <>
      <HistoryPage
        history={history}
        formatCurrency={formatCurrency}
        onEdit={handleEditHistory}
        onPromptDelete={promptDeleteHistory}
      />
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={cancelDeleteHistory}
        onConfirm={handleDeleteHistory}
        title="Confirmar Exclusão"
        message="Tem certeza que deseja excluir este item do histórico? Esta ação não pode ser desfeita."
      />
    </>
  );
}
