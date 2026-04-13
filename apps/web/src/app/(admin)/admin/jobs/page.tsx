"use client";

import { useState } from "react";
import {
  Briefcase,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Check,
  X,
  Star,
  AlertTriangle,
  Clock,
  MapPin,
  Building,
  ExternalLink,
  RefreshCw,
  MoreVertical,
  Flag,
  Ban,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Button, Card, Input, Badge } from "@/components/ui";

// Types
interface JobOffer {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  locationCity: string | null;
  locationCountry: string;
  contractType: string | null;
  experienceLevel: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  source: string;
  isActive: boolean;
  isFeatured: boolean;
  status: "pending" | "approved" | "rejected" | "flagged";
  viewsCount: number;
  applicationsCount: number;
  postedAt: Date;
  createdAt: Date;
  flags: JobFlag[];
}

interface JobFlag {
  type: string;
  message: string;
  severity: "low" | "medium" | "high";
}

// Données mockées
const mockJobs: JobOffer[] = [
  {
    id: "1",
    title: "Développeur Full Stack Senior",
    company: "Tech Innovations CI",
    locationCity: "Abidjan",
    locationCountry: "CI",
    contractType: "CDI",
    experienceLevel: "SENIOR",
    salaryMin: 800000,
    salaryMax: 1200000,
    source: "manual",
    isActive: true,
    isFeatured: true,
    status: "approved",
    viewsCount: 245,
    applicationsCount: 18,
    postedAt: new Date(Date.now() - 86400000),
    createdAt: new Date(Date.now() - 86400000),
    flags: [],
  },
  {
    id: "2",
    title: "Chef de Projet Digital",
    company: "Agence Web Pro",
    locationCity: "Abidjan",
    locationCountry: "CI",
    contractType: "CDI",
    experienceLevel: "CONFIRMED",
    salaryMin: 600000,
    salaryMax: 900000,
    source: "adzuna",
    isActive: true,
    isFeatured: false,
    status: "pending",
    viewsCount: 0,
    applicationsCount: 0,
    postedAt: new Date(),
    createdAt: new Date(),
    flags: [],
  },
  {
    id: "3",
    title: "Comptable Senior",
    company: "Finance Plus SARL",
    locationCity: "Yamoussoukro",
    locationCountry: "CI",
    contractType: "CDD",
    experienceLevel: "SENIOR",
    salaryMin: 500000,
    salaryMax: 700000,
    source: "manual",
    isActive: true,
    isFeatured: false,
    status: "approved",
    viewsCount: 89,
    applicationsCount: 5,
    postedAt: new Date(Date.now() - 259200000),
    createdAt: new Date(Date.now() - 259200000),
    flags: [],
  },
  {
    id: "4",
    title: "Gagnez 1 Million par Jour!",
    company: "Entreprise Miracle",
    locationCity: null,
    locationCountry: "CI",
    contractType: null,
    experienceLevel: null,
    salaryMin: null,
    salaryMax: null,
    source: "external",
    isActive: false,
    isFeatured: false,
    status: "flagged",
    viewsCount: 12,
    applicationsCount: 0,
    postedAt: new Date(Date.now() - 172800000),
    createdAt: new Date(Date.now() - 172800000),
    flags: [
      { type: "scam", message: "Titre suspect et promesses irréalistes", severity: "high" },
      { type: "misleading_salary", message: "Aucune information salariale vérifiable", severity: "medium" },
    ],
  },
  {
    id: "5",
    title: "Stage Marketing Digital",
    company: "StartUp Connect",
    locationCity: "Abidjan",
    locationCountry: "CI",
    contractType: "STAGE",
    experienceLevel: "JUNIOR",
    salaryMin: 100000,
    salaryMax: 150000,
    source: "adzuna",
    isActive: true,
    isFeatured: false,
    status: "pending",
    viewsCount: 0,
    applicationsCount: 0,
    postedAt: new Date(Date.now() - 3600000),
    createdAt: new Date(Date.now() - 3600000),
    flags: [],
  },
  {
    id: "6",
    title: "Ingénieur DevOps",
    company: "Cloud Services Africa",
    locationCity: "Abidjan",
    locationCountry: "CI",
    contractType: "CDI",
    experienceLevel: "CONFIRMED",
    salaryMin: 900000,
    salaryMax: 1500000,
    source: "manual",
    isActive: true,
    isFeatured: false,
    status: "rejected",
    viewsCount: 0,
    applicationsCount: 0,
    postedAt: new Date(Date.now() - 432000000),
    createdAt: new Date(Date.now() - 432000000),
    flags: [
      { type: "duplicate", message: "Offre similaire déjà publiée", severity: "low" },
    ],
  },
];

const contractLabels: Record<string, string> = {
  CDI: "CDI",
  CDD: "CDD",
  FREELANCE: "Freelance",
  STAGE: "Stage",
  ALTERNANCE: "Alternance",
  INTERIM: "Intérim",
};

const experienceLabels: Record<string, string> = {
  JUNIOR: "Junior",
  CONFIRMED: "Confirmé",
  SENIOR: "Senior",
  EXPERT: "Expert",
};

const sourceLabels: Record<string, { label: string; color: string }> = {
  manual: { label: "Manuel", color: "bg-blue-100 text-blue-700" },
  adzuna: { label: "Adzuna", color: "bg-purple-100 text-purple-700" },
  external: { label: "Externe", color: "bg-gray-100 text-gray-700" },
};

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ElementType }
> = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-700", icon: Clock },
  approved: { label: "Approuvé", color: "bg-green-100 text-green-700", icon: CheckCircle },
  rejected: { label: "Rejeté", color: "bg-red-100 text-red-700", icon: XCircle },
  flagged: { label: "Signalé", color: "bg-orange-100 text-orange-700", icon: Flag },
};

export default function JobsPage() {
  const [jobs, setJobs] = useState(mockJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedSource, setSelectedSource] = useState<string>("");
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

  const pendingCount = jobs.filter((j) => j.status === "pending").length;
  const flaggedCount = jobs.filter((j) => j.status === "flagged").length;
  const activeCount = jobs.filter((j) => j.status === "approved" && j.isActive).length;

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !selectedStatus || job.status === selectedStatus;
    const matchesSource = !selectedSource || job.source === selectedSource;
    return matchesSearch && matchesStatus && matchesSource;
  });

  const handleApprove = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id ? { ...j, status: "approved" as const, isActive: true } : j
      )
    );
    setShowActionMenu(null);
  };

  const handleReject = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id ? { ...j, status: "rejected" as const, isActive: false } : j
      )
    );
    setShowActionMenu(null);
  };

  const handleToggleFeatured = (id: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, isFeatured: !j.isFeatured } : j))
    );
  };

  const handleToggleActive = (id: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, isActive: !j.isActive } : j))
    );
  };

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return "Non précisé";
    const format = (n: number) =>
      new Intl.NumberFormat("fr-FR", { notation: "compact" }).format(n);
    if (min && max) return `${format(min)} - ${format(max)} XOF`;
    if (min) return `À partir de ${format(min)} XOF`;
    return `Jusqu'à ${format(max!)} XOF`;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 3600000) return "Il y a moins d'1h";
    if (diff < 86400000) return `Il y a ${Math.floor(diff / 3600000)}h`;
    if (diff < 604800000) return `Il y a ${Math.floor(diff / 86400000)}j`;
    return date.toLocaleDateString("fr-FR");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Offres d'emploi</h1>
          <p className="text-gray-500 mt-1">
            Gérez et modérez les offres d'emploi
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Synchroniser
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle offre
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
              <p className="text-sm text-gray-500">Total offres</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-100">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
              <p className="text-sm text-gray-500">En attente</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-100">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
              <p className="text-sm text-gray-500">Actives</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-100">
              <Flag className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{flaggedCount}</p>
              <p className="text-sm text-gray-500">Signalées</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filtres */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par titre ou entreprise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="approved">Approuvé</option>
            <option value="rejected">Rejeté</option>
            <option value="flagged">Signalé</option>
          </select>

          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Toutes les sources</option>
            <option value="manual">Manuel</option>
            <option value="adzuna">Adzuna</option>
            <option value="external">Externe</option>
          </select>
        </div>
      </Card>

      {/* Actions rapides pour les offres en attente */}
      {pendingCount > 0 && (
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-800">
                  {pendingCount} offre(s) en attente de modération
                </p>
                <p className="text-sm text-yellow-600">
                  Vérifiez et approuvez les nouvelles offres
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedStatus("pending")}
            >
              Voir les offres en attente
            </Button>
          </div>
        </Card>
      )}

      {/* Liste des offres */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-medium text-gray-600">Offre</th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Localisation
                </th>
                <th className="text-left p-4 font-medium text-gray-600">Contrat</th>
                <th className="text-left p-4 font-medium text-gray-600">Salaire</th>
                <th className="text-left p-4 font-medium text-gray-600">Source</th>
                <th className="text-left p-4 font-medium text-gray-600">Statut</th>
                <th className="text-left p-4 font-medium text-gray-600">Stats</th>
                <th className="text-left p-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => {
                const StatusIcon = statusConfig[job.status].icon;
                return (
                  <tr
                    key={job.id}
                    className={`border-b hover:bg-gray-50 ${
                      job.status === "flagged" ? "bg-orange-50" : ""
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Building className="h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900">
                              {job.title}
                            </p>
                            {job.isFeatured && (
                              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{job.company}</p>
                          {job.flags.length > 0 && (
                            <div className="flex items-center gap-1 mt-1">
                              <AlertTriangle className="h-3 w-3 text-orange-500" />
                              <span className="text-xs text-orange-600">
                                {job.flags.length} problème(s) détecté(s)
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {job.locationCity || "Non précisé"}
                      </div>
                    </td>
                    <td className="p-4">
                      {job.contractType ? (
                        <Badge className="bg-gray-100 text-gray-700">
                          {contractLabels[job.contractType] || job.contractType}
                        </Badge>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {formatSalary(job.salaryMin, job.salaryMax)}
                    </td>
                    <td className="p-4">
                      <Badge className={sourceLabels[job.source]?.color || ""}>
                        {sourceLabels[job.source]?.label || job.source}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={statusConfig[job.status].color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[job.status].label}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-600">
                        <p>{job.viewsCount} vues</p>
                        <p className="text-xs text-gray-400">
                          {job.applicationsCount} candidatures
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        {job.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleApprove(job.id)}
                              className="p-1.5 rounded bg-green-100 text-green-600 hover:bg-green-200"
                              title="Approuver"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleReject(job.id)}
                              className="p-1.5 rounded bg-red-100 text-red-600 hover:bg-red-200"
                              title="Rejeter"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => setSelectedJob(job)}
                          className="p-1.5 rounded hover:bg-gray-100"
                          title="Voir détails"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </button>
                        <button
                          onClick={() => handleToggleFeatured(job.id)}
                          className={`p-1.5 rounded hover:bg-gray-100 ${
                            job.isFeatured ? "text-amber-500" : "text-gray-400"
                          }`}
                          title={job.isFeatured ? "Retirer featured" : "Mettre en avant"}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              job.isFeatured ? "fill-amber-500" : ""
                            }`}
                          />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() =>
                              setShowActionMenu(
                                showActionMenu === job.id ? null : job.id
                              )
                            }
                            className="p-1.5 rounded hover:bg-gray-100"
                          >
                            <MoreVertical className="h-4 w-4 text-gray-500" />
                          </button>
                          {showActionMenu === job.id && (
                            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border z-10">
                              <button
                                onClick={() => handleToggleActive(job.id)}
                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                              >
                                {job.isActive ? (
                                  <>
                                    <Ban className="h-4 w-4" />
                                    Désactiver
                                  </>
                                ) : (
                                  <>
                                    <Check className="h-4 w-4" />
                                    Activer
                                  </>
                                )}
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">
                                <Edit2 className="h-4 w-4" />
                                Modifier
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600">
                                <Trash2 className="h-4 w-4" />
                                Supprimer
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t">
          <p className="text-sm text-gray-500">
            Affichage de {filteredJobs.length} offres
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Précédent
            </Button>
            <Button variant="outline" size="sm">
              Suivant
            </Button>
          </div>
        </div>
      </Card>

      {/* Modal détails */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-2xl p-6 m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedJob.title}
                </h3>
                <p className="text-gray-500">{selectedJob.company}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Flags */}
            {selectedJob.flags.length > 0 && (
              <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <h4 className="font-medium text-orange-800 mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Problèmes détectés
                </h4>
                <ul className="space-y-2">
                  {selectedJob.flags.map((flag, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-orange-700"
                    >
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          flag.severity === "high"
                            ? "bg-red-100 text-red-700"
                            : flag.severity === "medium"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {flag.type}
                      </span>
                      <span>{flag.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">Localisation</p>
                <p className="font-medium">
                  {selectedJob.locationCity || "Non précisé"},{" "}
                  {selectedJob.locationCountry}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contrat</p>
                <p className="font-medium">
                  {selectedJob.contractType
                    ? contractLabels[selectedJob.contractType]
                    : "Non précisé"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Expérience</p>
                <p className="font-medium">
                  {selectedJob.experienceLevel
                    ? experienceLabels[selectedJob.experienceLevel]
                    : "Non précisé"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Salaire</p>
                <p className="font-medium">
                  {formatSalary(selectedJob.salaryMin, selectedJob.salaryMax)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Source</p>
                <Badge className={sourceLabels[selectedJob.source]?.color || ""}>
                  {sourceLabels[selectedJob.source]?.label || selectedJob.source}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-500">Publié le</p>
                <p className="font-medium">{formatDate(selectedJob.postedAt)}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">
                  {selectedJob.viewsCount}
                </p>
                <p className="text-sm text-gray-500">Vues</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">
                  {selectedJob.applicationsCount}
                </p>
                <p className="text-sm text-gray-500">Candidatures</p>
              </div>
              <div className="text-center">
                <Badge className={statusConfig[selectedJob.status].color}>
                  {statusConfig[selectedJob.status].label}
                </Badge>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              {selectedJob.status === "pending" && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleReject(selectedJob.id);
                      setSelectedJob(null);
                    }}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Rejeter
                  </Button>
                  <Button
                    onClick={() => {
                      handleApprove(selectedJob.id);
                      setSelectedJob(null);
                    }}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Approuver
                  </Button>
                </>
              )}
              {selectedJob.status !== "pending" && (
                <Button variant="outline" onClick={() => setSelectedJob(null)}>
                  Fermer
                </Button>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
