"use client";

import React from "react";
import { Button } from "./button";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border-4 border-text-dark bg-card-papiro p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-bebas text-3xl uppercase tracking-wider">{title}</h2>
        <p className="mt-4 text-lg text-text-dark/80">{message}</p>
        <div className="mt-8 flex justify-end gap-4">
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button variant="destructive" onClick={onConfirm}>Confirmar</Button>
        </div>
      </div>
    </div>
  );
}