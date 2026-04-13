"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Briefcase,
  CreditCard,
  Settings,
  Shield,
  PenTool,
  Menu,
  X,
  ChevronDown,
  Bell,
  Search,
  LogOut,
  User,
  BarChart3,
  TrendingUp,
  MessageSquare,
  HelpCircle,
  Database,
  Globe,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui";

// Navigation items for admin sidebar
const navigationItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    color: "text-blue-500",
  },
  {
    name: "Utilisateurs",
    href: "/admin/users",
    icon: Users,
    color: "text-violet-500",
    badge: "12",
  },
  {
    name: "CVs & Templates",
    href: "/admin/cvs",
    icon: FileText,
    color: "text-purple-500",
  },
  {
    name: "Offres d'emploi",
    href: "/admin/jobs",
    icon: Briefcase,
    color: "text-orange-500",
    badge: "5",
  },
  {
    name: "Finances",
    href: "/admin/finances",
    icon: CreditCard,
    color: "text-green-500",
  },
  {
    name: "Blog & SEO",
    href: "/admin/blog",
    icon: PenTool,
    color: "text-cyan-500",
    submenu: [
      { name: "Articles", href: "/admin/blog" },
      { name: "Catégories", href: "/admin/blog/categories" },
      { name: "SEO Dashboard", href: "/admin/blog/seo" },
      { name: "Médias", href: "/admin/blog/media" },
    ],
  },
  {
    name: "Messages",
    href: "/admin/messages",
    icon: MessageSquare,
    color: "text-pink-500",
    badge: "3",
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
    color: "text-indigo-500",
  },
  {
    name: "Paramètres",
    href: "/admin/settings",
    icon: Settings,
    color: "text-gray-500",
    submenu: [
      { name: "Général", href: "/admin/settings" },
      { name: "Tarification", href: "/admin/settings/pricing" },
      { name: "Intégrations", href: "/admin/settings/integrations" },
      { name: "SEO Global", href: "/admin/settings/seo" },
    ],
  },
  {
    name: "Logs & Audit",
    href: "/admin/logs",
    icon: Shield,
    color: "text-red-500",
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleSubmenu = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-gray-900 text-white transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-20"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-800">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Shield className="h-6 w-6 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <span className="text-lg font-bold">CVLab</span>
                <span className="ml-1 text-xs text-gray-400">Admin</span>
              </div>
            )}
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:block p-1 rounded hover:bg-gray-800"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1 rounded hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {navigationItems.map((item) => (
              <li key={item.name}>
                {item.submenu ? (
                  <div>
                    <button
                      onClick={() => toggleSubmenu(item.name)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        isActive(item.href)
                          ? "bg-gray-800 text-white"
                          : "text-gray-400 hover:bg-gray-800 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className={`h-5 w-5 ${item.color}`} />
                        {sidebarOpen && <span>{item.name}</span>}
                      </div>
                      {sidebarOpen && (
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expandedMenus.includes(item.name) ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>
                    {sidebarOpen && expandedMenus.includes(item.name) && (
                      <ul className="mt-1 ml-4 space-y-1 border-l border-gray-700 pl-4">
                        {item.submenu.map((subitem) => (
                          <li key={subitem.name}>
                            <Link
                              href={subitem.href}
                              className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                pathname === subitem.href
                                  ? "bg-gray-800 text-white"
                                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
                              }`}
                            >
                              {subitem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive(item.href)
                        ? "bg-gray-800 text-white"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`h-5 w-5 ${item.color}`} />
                      {sidebarOpen && <span>{item.name}</span>}
                    </div>
                    {sidebarOpen && item.badge && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-medium text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* User section */}
        <div className="border-t border-gray-800 p-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <Globe className="h-5 w-5" />
            {sidebarOpen && <span>Retour au site</span>}
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "lg:pl-64" : "lg:pl-20"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Search */}
            <div className="hidden md:flex items-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-64 bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
              <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-gray-300 bg-white px-1.5 text-xs text-gray-500">
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  3
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg">
                  <div className="border-b border-gray-100 px-4 py-3">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    <div className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">Nouveau paiement reçu</p>
                      <p className="text-xs text-gray-500 mt-1">5,000 XOF - Il y a 5 min</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">Nouvel utilisateur inscrit</p>
                      <p className="text-xs text-gray-500 mt-1">Jean Dupont - Il y a 15 min</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-gray-50">
                      <p className="text-sm font-medium text-gray-900">Paiement échoué</p>
                      <p className="text-xs text-gray-500 mt-1">Transaction #1234 - Il y a 1h</p>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 px-4 py-2">
                    <Link href="/admin/notifications" className="text-sm text-blue-600 hover:text-blue-700">
                      Voir toutes les notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Help */}
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <HelpCircle className="h-5 w-5 text-gray-600" />
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-medium">
                  A
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-900">Admin</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-gray-200 bg-white shadow-lg">
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="font-medium text-gray-900">Admin CVLab</p>
                    <p className="text-sm text-gray-500">admin@cvlab.ci</p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/admin/profile"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <User className="h-4 w-4" />
                      Mon profil
                    </Link>
                    <Link
                      href="/admin/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <Settings className="h-4 w-4" />
                      Paramètres
                    </Link>
                  </div>
                  <div className="border-t border-gray-100 py-1">
                    <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
