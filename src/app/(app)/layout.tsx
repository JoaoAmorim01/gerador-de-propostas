"use client";

import Link from "next/link";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { LoginPage } from "@/app/login-page";
import {
  AdminIcon,
  DashboardIcon,
  HistoryIcon,
  LogoutIcon,
  MenuIcon,
} from "@/components/ui/icons";

// --- Componente Principal da Aplicação ---
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Manter logado para desenvolvimento. Mude para 'false' para ver o login.
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const pathname = usePathname();

  const NavLink = ({
    page,
    icon,
    text,
    isExpanded,
    onClick,
  }: {
    page: string;
    icon: React.ReactNode;
    text: string;
    isExpanded: boolean;
    onClick: () => void;
  }) => {
    const isActive = (pathname === "/" && page === "") || (page !== "" && pathname.startsWith(`/${page}`));
    return (
      <li>
      <Link
        href={`/${page}`}
        onClick={onClick}
        className={`flex items-center rounded-lg p-3 font-bebas text-2xl uppercase tracking-wider transition-colors duration-200 ${
          isActive
            ? "bg-card-papiro/80 text-text-dark"
            : "text-text-dark/80 hover:bg-card-papiro/50 hover:text-text-dark"
        } ${!isExpanded && "justify-center"}`}
      >
        {icon}
        <span
          className={`nav-text ml-4 whitespace-nowrap transition-opacity duration-200 ${
            !isExpanded ? "opacity-0 hidden" : "opacity-100"
          }`}
        >
          {text}
        </span>
      </Link>
      </li>
    );
  };

  const SidebarContent = ({
    isExpanded,
    onLinkClick,
  }: {
    isExpanded: boolean;
    onLinkClick?: () => void;
  }) => {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div
            className={`mb-12 flex items-center transition-all duration-300 ${
              isExpanded ? "justify-start" : "justify-center"
            }`}
          >
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-zinc-900 bg-background-creme font-bebas text-3xl font-bold">
              UT
            </div>
            <div
              className={`ml-3 text-left transition-all duration-200 ease-in-out ${
                !isExpanded
                  ? "invisible h-0 w-0 opacity-0"
                  : "visible h-auto w-auto opacity-100"
              }`}
            >
              <h1 className="font-bebas text-3xl leading-none">UBUNTU</h1>
              <h1 className="font-bebas text-3xl leading-none">TECH</h1>
            </div>
          </div>
          <ul className="space-y-4">
            <NavLink
              page="" // Raiz do grupo (app)
              icon={<DashboardIcon className="h-7 w-7 flex-shrink-0" />}
              text="Dashboard"
              isExpanded={isExpanded}
              onClick={onLinkClick || (() => {})}
            />
            <NavLink
              page="history"
              icon={<HistoryIcon className="h-7 w-7 flex-shrink-0" />}
              text="Histórico"
              isExpanded={isExpanded}
              onClick={onLinkClick || (() => {})}
            />
            <NavLink
              page="admin"
              icon={<AdminIcon className="h-7 w-7 flex-shrink-0" />}
              text="Admin"
              isExpanded={isExpanded}
              onClick={onLinkClick || (() => {})}
            />
          </ul>
        </div>
        <div>
          <a
            href="#"
            onClick={() => setIsLoggedIn(false)}
            className={`flex items-center rounded-lg p-3 font-bebas text-2xl uppercase tracking-wider text-text-dark/80 transition-colors duration-200 hover:bg-card-papiro/50 hover:text-text-dark ${
              !isExpanded && "justify-center"
            }`}
          >
            <LogoutIcon className="h-7 w-7 flex-shrink-0" />
            <span
              className={`ml-4 whitespace-nowrap transition-opacity duration-200 ${
                !isExpanded ? "hidden opacity-0" : "opacity-100"
              }`}
            >
              Sair
            </span>
          </a>
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen bg-background-creme text-zinc-900">
      {/* --- Desktop Sidebar --- */}
      <aside
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
        className={`hidden flex-col border-r-4 border-zinc-900 bg-ubuntu-yellow p-6 transition-all duration-300 ease-in-out md:flex ${
          isSidebarHovered ? "w-72" : "w-28"
        }`}
      >
        <SidebarContent isExpanded={isSidebarHovered} />
      </aside>

      {/* --- Mobile Sidebar & Overlay --- */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-60 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-72 border-r-4 border-zinc-900 bg-ubuntu-yellow p-6 transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent
          isExpanded={true}
          onLinkClick={() => setIsMobileMenuOpen(false)}
        />
      </aside>

      {/* --- Main Content Area --- */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b-4 border-zinc-900 bg-ubuntu-yellow p-4 md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-zinc-900"
            aria-label="Abrir menu"
          >
            <MenuIcon className="h-8 w-8" />
          </button>
          <div className="flex items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-zinc-900 bg-background-creme font-bebas text-2xl font-bold">
              UT
            </div>
            <div className="ml-2 text-left">
              <h1 className="font-bebas text-2xl leading-none">UBUNTU</h1>
              <h1 className="font-bebas text-2xl leading-none">TECH</h1>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}