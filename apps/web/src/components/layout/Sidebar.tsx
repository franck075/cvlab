"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import {
  LayoutDashboard,
  FileText,
  Target,
  Briefcase,
  Mail,
  MessageSquare,
  ClipboardList,
  Settings,
  CreditCard,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Coins,
  Bell,
  User,
} from "lucide-react";
import { useMe, useCredits } from "@/lib/api";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
}

const mainNavItems: NavItem[] = [
  {
    label: "Tableau de bord",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Mes CV",
    href: "/dashboard/cvs",
    icon: FileText,
    badge: 3,
  },
  {
    label: "Analyse CV",
    href: "/dashboard/analyzer",
    icon: Target,
  },
  {
    label: "Offres d'emploi",
    href: "/dashboard/jobs",
    icon: Briefcase,
    badge: "12",
  },
  {
    label: "Candidatures",
    href: "/dashboard/applications",
    icon: ClipboardList,
    badge: 5,
  },
  {
    label: "Lettres de motivation",
    href: "/dashboard/cover-letters",
    icon: Mail,
  },
  {
    label: "Préparation entretien",
    href: "/dashboard/interviews",
    icon: MessageSquare,
  },
];

const secondaryNavItems: NavItem[] = [
  {
    label: "Acheter des crédits",
    href: "/dashboard/credits",
    icon: CreditCard,
  },
  {
    label: "Paramètres",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Aide",
    href: "/dashboard/help",
    icon: HelpCircle,
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { data: me } = useMe();
  const { data: creditData } = useCredits();

  const user = {
    name: me?.name ?? "Utilisateur",
    email: me?.email ?? "",
    credits: creditData?.credits ?? 0,
    avatar: me?.avatar ?? null,
  };

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300",
        isCollapsed ? "w-20" : "w-64",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold">
            CV
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold text-gray-900">CVLab</span>
          )}
        </Link>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Credits Display */}
      <div className={cn("border-b border-gray-200 p-4", isCollapsed && "px-2")}>
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl bg-primary-50 p-3",
            isCollapsed && "justify-center"
          )}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
            <Coins className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <div>
              <p className="text-xs text-gray-600">Crédits disponibles</p>
              <p className="text-lg font-bold text-primary">{user.credits}</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <Link href="/dashboard/credits" className="mt-3 block">
            <Button variant="outline" size="sm" className="w-full">
              Acheter des crédits
            </Button>
          </Link>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100",
                    isCollapsed && "justify-center px-2"
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span
                          className={cn(
                            "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium",
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-primary-50 text-primary"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="my-4 border-t border-gray-200" />

        {/* Secondary Navigation */}
        <ul className="space-y-1">
          {secondaryNavItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100",
                    isCollapsed && "justify-center px-2"
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-200 p-4">
        <div
          className={cn(
            "flex items-center gap-3",
            isCollapsed && "justify-center"
          )}
        >
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-600">
              <User className="h-5 w-5" />
            </div>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-success" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium text-gray-900">
                {user.name}
              </p>
              <p className="truncate text-xs text-gray-500">{user.email}</p>
            </div>
          )}
          {!isCollapsed && (
            <div className="flex items-center gap-1">
              <button className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700">
                <Bell className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-error">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
