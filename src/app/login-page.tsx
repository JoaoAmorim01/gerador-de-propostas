"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, LoginFormData } from "@/lib/schemas";

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {/* Camada de Fundo */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/BACKGROUND.PNG')" }}
      >
        {/* Overlay para melhorar a legibilidade */}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-lg border-4 border-text-dark bg-card-papiro p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1
            className="font-square text-5xl font-bold tracking-wider text-transparent"
            style={{
              WebkitTextStroke: "2px #1a1a1a",
              textShadow: "3px 3px #FFD700",
            }}
          >
            UBUNTU TECH
          </h1>
        </div>

        <h2 className="mb-6 text-center font-bebas text-4xl uppercase tracking-wider text-text-dark">
          Login
        </h2>

        <form
          className="space-y-6"
          onSubmit={handleSubmit(onLogin)}
        >
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" placeholder="seu@email.com" {...register("email")} />
            {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input id="password" type="password" placeholder="********" {...register("password")} />
            {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <Button type="submit">Entrar</Button>
        </form>
      </div>
    </main>
  );
}