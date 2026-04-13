"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Filter,
  Plus,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  FileText,
  Eye,
  Edit,
  Trash2,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";

// Types
interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: "USER" | "ADMIN" | "SUPERADMIN";
  status: "active" | "inactive" | "suspended";
  credits: number;
  cvsCount: number;
  createdAt: string;
  lastLoginAt?: string;
  emailVerified: boolean;
}

// Données fictives
const mockUsers: User[] = [
  {
    id: "1",
    name: "Marie Koné",
    email: "marie.kone@email.com",
    phone: "+225 07 12 34 56 78",
    role: "USER",
    status: "active",
    credits: 45,
    cvsCount: 3,
    createdAt: "2024-01-15",
    lastLoginAt: "2024-02-01",
    emailVerified: true,
  },
  {
    id: "2",
    name: "Jean Ouattara",
    email: "jean.ouattara@email.com",
    phone: "+225 05 98 76 54 32",
    role: "USER",
    status: "active",
    credits: 12,
    cvsCount: 1,
    createdAt: "2024-01-20",
    lastLoginAt: "2024-02-01",
    emailVerified: true,
  },
  {
    id: "3",
    name: "Fatou Diallo",
    email: "fatou.diallo@email.com",
    role: "ADMIN",
    status: "active",
    credits: 100,
    cvsCount: 5,
    createdAt: "2024-01-10",
    lastLoginAt: "2024-02-01",
    emailVerified: true,
  },
  {
    id: "4",
    name: "Kouamé Yao",
    email: "kouame.yao@email.com",
    phone: "+225 01 23 45 67 89",
    role: "USER",
    status: "suspended",
    credits: 0,
    cvsCount: 2,
    createdAt: "2024-01-25",
    emailVerified: false,
  },
  {
    id: "5",
    name: "Aminata Touré",
    email: "aminata.toure@email.com",
    role: "USER",
    status: "inactive",
    credits: 5,
    cvsCount: 0,
    createdAt: "2024-01-28",
    emailVerified: true,
  },
  {
    id: "6",
    name: "Ibrahim Sanogo",
    email: "ibrahim.sanogo@email.com",
    phone: "+225 07 55 44 33 22",
    role: "USER",
    status: "active",
    credits: 78,
    cvsCount: 4,
    createdAt: "2024-01-12",
    lastLoginAt: "2024-01-31",
    emailVerified: true,
  },
  {
    id: "7",
    name: "Admin CVLab",
    email: "admin@cvlab.ci",
    role: "SUPERADMIN",
    status: "active",
    credits: 999,
    cvsCount: 0,
    createdAt: "2024-01-01",
    lastLoginAt: "2024-02-01",
    emailVerified: true,
  },
];

// Helpers
function getRoleBadge(role: User["role"]) {
  switch (role) {
    case "SUPERADMIN":
      return (
        <Badge className="bg-red-100 text-red-700 border-red-200">
          <ShieldAlert className="mr-1 h-3 w-3" />
          Super Admin
        </Badge>
      );
    case "ADMIN":
      return (
        <Badge className="bg-purple-100 text-purple-700 border-purple-200">
          <ShieldCheck className="mr-1 h-3 w-3" />
          Admin
        </Badge>
      );
    default:
      return (
        <Badge className="bg-gray-100 text-gray-700 border-gray-200">
          <Shield className="mr-1 h-3 w-3" />
          Utilisateur
        </Badge>
      );
  }
}

function getStatusBadge(status: User["status"]) {
  switch (status) {
    case "active":
      return (
        <Badge className="bg-green-100 text-green-700 border-green-200">
          <CheckCircle className="mr-1 h-3 w-3" />
          Actif
        </Badge>
      );
    case "inactive":
      return (
        <Badge className="bg-gray-100 text-gray-700 border-gray-200">
          <Clock className="mr-1 h-3 w-3" />
          Inactif
        </Badge>
      );
    case "suspended":
      return (
        <Badge className="bg-red-100 text-red-700 border-red-200">
          <XCircle className="mr-1 h-3 w-3" />
          Suspendu
        </Badge>
      );
  }
}

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Filter users
  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "all" || user.role === selectedRole;
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const toggleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map((u) => u.id));
    }
  };

  const toggleSelectUser = (id: string) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
          <p className="mt-1 text-gray-600">
            Gérez les comptes utilisateurs de la plateforme
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
          <Link href="/admin/users/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nouvel utilisateur
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total utilisateurs</p>
                <p className="text-2xl font-bold text-blue-700">2,847</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Utilisateurs actifs</p>
                <p className="text-2xl font-bold text-green-700">2,156</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Nouveaux (7 jours)</p>
                <p className="text-2xl font-bold text-purple-700">128</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center">
                <Plus className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50 border-yellow-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">Crédits totaux</p>
                <p className="text-2xl font-bold text-yellow-700">45,230</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-yellow-500 flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher par nom ou email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={showFilters ? "bg-gray-100" : ""}
              >
                <Filter className="mr-2 h-4 w-4" />
                Filtres
              </Button>
            </div>

            {/* Quick Filters */}
            <div className="flex items-center gap-2">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="all">Tous les rôles</option>
                <option value="USER">Utilisateurs</option>
                <option value="ADMIN">Admins</option>
                <option value="SUPERADMIN">Super Admins</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actifs</option>
                <option value="inactive">Inactifs</option>
                <option value="suspended">Suspendus</option>
              </select>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-blue-50 border border-blue-200 px-4 py-2">
              <span className="text-sm text-blue-700 font-medium">
                {selectedUsers.length} sélectionné(s)
              </span>
              <div className="flex items-center gap-2 ml-auto">
                <Button variant="outline" size="sm">
                  Envoyer email
                </Button>
                <Button variant="outline" size="sm">
                  Ajouter crédits
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                  Suspendre
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-4 py-3 text-left">
                  <button className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700">
                    Utilisateur
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-4 py-3 text-left">
                  <button className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700">
                    Crédits
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CVs
                </th>
                <th className="px-4 py-3 text-left">
                  <button className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase tracking-wider hover:text-gray-700">
                    Inscription
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => toggleSelectUser(user.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-medium">
                        {user.avatar ? (
                          <img src={user.avatar} alt="" className="h-10 w-10 rounded-full" />
                        ) : (
                          user.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-gray-500">{user.email}</p>
                          {user.emailVerified && (
                            <span title="Email vérifié">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{getRoleBadge(user.role)}</td>
                  <td className="px-4 py-3">{getStatusBadge(user.status)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium text-gray-900">{user.credits}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4 text-purple-500" />
                      <span className="text-gray-600">{user.cvsCount}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm text-gray-900">
                        {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                      </p>
                      {user.lastLoginAt && (
                        <p className="text-xs text-gray-500">
                          Dernière connexion: {new Date(user.lastLoginAt).toLocaleDateString("fr-FR")}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                      >
                        <MoreVertical className="h-5 w-5" />
                      </button>
                      {openMenuId === user.id && (
                        <div className="absolute right-0 top-full mt-1 z-10 w-48 rounded-lg bg-white shadow-lg border border-gray-200 py-1">
                          <Link
                            href={`/admin/users/${user.id}`}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            <Eye className="h-4 w-4" />
                            Voir le profil
                          </Link>
                          <Link
                            href={`/admin/users/${user.id}/edit`}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            <Edit className="h-4 w-4" />
                            Modifier
                          </Link>
                          <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <CreditCard className="h-4 w-4" />
                            Ajouter des crédits
                          </button>
                          <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <Mail className="h-4 w-4" />
                            Envoyer un email
                          </button>
                          <hr className="my-1 border-gray-100" />
                          {user.status !== "suspended" ? (
                            <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-orange-600 hover:bg-orange-50">
                              <XCircle className="h-4 w-4" />
                              Suspendre
                            </button>
                          ) : (
                            <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-green-600 hover:bg-green-50">
                              <CheckCircle className="h-4 w-4" />
                              Réactiver
                            </button>
                          )}
                          <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                            <Trash2 className="h-4 w-4" />
                            Supprimer
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
          <div className="text-sm text-gray-500">
            Affichage de <span className="font-medium">1</span> à{" "}
            <span className="font-medium">{filteredUsers.length}</span> sur{" "}
            <span className="font-medium">{mockUsers.length}</span> utilisateurs
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="h-4 w-4" />
              Précédent
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-50 text-blue-600 border-blue-200">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              Suivant
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
