"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input } from "@/components/ui";
import {
  Search,
  Bell,
  Plus,
  Menu,
  X,
  FileText,
  Target,
  Briefcase,
  Mail,
} from "lucide-react";

interface DashboardHeaderProps {
  onMenuClick?: () => void;
  isMobileMenuOpen?: boolean;
}

export function DashboardHeader({
  onMenuClick,
  isMobileMenuOpen,
}: DashboardHeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Simulated notifications
  const notifications = [
    {
      id: 1,
      title: "Nouvelle offre correspondante",
      message: "Développeur Full-Stack chez TechCorp",
      time: "Il y a 5 min",
      read: false,
    },
    {
      id: 2,
      title: "CV analysé",
      message: "Votre score ATS a augmenté de 15 points",
      time: "Il y a 2h",
      read: false,
    },
    {
      id: 3,
      title: "Candidature vue",
      message: "Une entreprise a consulté votre candidature",
      time: "Hier",
      read: true,
    },
  ];

  const quickActions = [
    {
      label: "Créer un CV",
      href: "/dashboard/cvs/new",
      icon: FileText,
      color: "bg-primary",
    },
    {
      label: "Analyser un CV",
      href: "/dashboard/analyzer",
      icon: Target,
      color: "bg-success",
    },
    {
      label: "Parcourir les offres",
      href: "/dashboard/jobs",
      icon: Briefcase,
      color: "bg-warning",
    },
    {
      label: "Lettre de motivation",
      href: "/dashboard/cover-letters/new",
      icon: Mail,
      color: "bg-info",
    },
  ];

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
      >
        {isMobileMenuOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>

      {/* Search Bar - Desktop */}
      <div className="hidden flex-1 lg:block lg:max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Rechercher des offres, CV, entreprises..."
            className="w-full pl-10"
          />
        </div>
      </div>

      {/* Mobile Search Button */}
      <button
        onClick={() => setShowSearch(!showSearch)}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
      >
        <Search className="h-6 w-6" />
      </button>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Quick Actions */}
        <div className="relative">
          <Button
            size="sm"
            onClick={() => {
              setShowQuickActions(!showQuickActions);
              setShowNotifications(false);
            }}
          >
            <Plus className="h-4 w-4 lg:mr-2" />
            <span className="hidden lg:inline">Nouveau</span>
          </Button>

          {/* Quick Actions Dropdown */}
          {showQuickActions && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowQuickActions(false)}
              />
              <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                {quickActions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    onClick={() => setShowQuickActions(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${action.color} text-white`}
                    >
                      <action.icon className="h-4 w-4" />
                    </div>
                    {action.label}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowQuickActions(false);
            }}
            className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <Bell className="h-6 w-6" />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-medium text-white">
              2
            </span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg">
                <div className="flex items-center justify-between border-b border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  <button className="text-sm text-primary hover:underline">
                    Tout marquer comme lu
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`border-b border-gray-100 p-4 transition-colors hover:bg-gray-50 ${
                        !notification.read ? "bg-primary-50/50" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {!notification.read && (
                          <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        )}
                        <div className={notification.read ? "ml-5" : ""}>
                          <p className="text-sm font-medium text-gray-900">
                            {notification.title}
                          </p>
                          <p className="mt-0.5 text-sm text-gray-600">
                            {notification.message}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 p-3 text-center">
                  <Link
                    href="/dashboard/notifications"
                    className="text-sm font-medium text-primary hover:underline"
                    onClick={() => setShowNotifications(false)}
                  >
                    Voir toutes les notifications
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearch && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-gray-200 bg-white p-4 shadow-lg lg:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              type="search"
              placeholder="Rechercher..."
              className="w-full pl-10"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
