"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input, Card, CardContent, Badge } from "@/components/ui";
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  Filter,
  ChevronDown,
  Heart,
  ExternalLink,
  BookmarkPlus,
  Sparkles,
  X,
  RefreshCw,
} from "lucide-react";
import { useJobs, type JobOffer as BaseJobOffer } from "@/lib/api";

type JobOffer = BaseJobOffer & {
  matchScore?: number;
};

// SAMPLE_JOBS removed

// Contract type labels
const CONTRACT_LABELS: Record<string, string> = {
  CDI: "CDI",
  CDD: "CDD",
  FREELANCE: "Freelance",
  STAGE: "Stage",
  ALTERNANCE: "Alternance",
  INTERIM: "Intérim",
};

// Experience level labels
const EXPERIENCE_LABELS: Record<string, string> = {
  JUNIOR: "Junior (0-2 ans)",
  CONFIRMED: "Confirmé (2-5 ans)",
  SENIOR: "Senior (5+ ans)",
  EXPERT: "Expert (10+ ans)",
};

// Format salary
function formatSalary(min?: number, max?: number, currency: string = "XOF"): string {
  if (!min && !max) return "À négocier";

  const format = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${Math.round(n / 1000)}K`;
    return n.toString();
  };

  if (min && max) {
    return `${format(min)} - ${format(max)} ${currency}/mois`;
  }
  if (min) return `${format(min)}+ ${currency}/mois`;
  if (max) return `Jusqu'à ${format(max)} ${currency}/mois`;
  return "À négocier";
}

// Format date
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return "Hier";
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

// Job Card Component
function JobCard({ job, onSave }: { job: JobOffer; onSave?: () => void }) {
  return (
    <Card className={`hover:shadow-md transition-shadow ${job.isFeatured ? "border-primary/30 bg-primary/5" : ""}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
            {job.companyLogo ? (
              <img src={job.companyLogo} alt={job.company} className="w-full h-full object-contain rounded-lg" />
            ) : (
              <Building2 className="w-6 h-6 text-gray-400" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/jobs/${job.id}`}
                    className="font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-1"
                  >
                    {job.title}
                  </Link>
                  {job.isFeatured && (
                    <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px]">
                      À la une
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">{job.company}</p>
              </div>

              {/* Match Score */}
              {job.matchScore && (
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    job.matchScore >= 80
                      ? "bg-green-100 text-green-700"
                      : job.matchScore >= 60
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {job.matchScore}% match
                </div>
              )}
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {(job as unknown as { locationCity?: string }).locationCity ?? 'CI'}
                {job.isRemote && (
                  <Badge variant="secondary" className="ml-1 text-[10px]">
                    Remote
                  </Badge>
                )}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                {CONTRACT_LABELS[job.contractType ?? ''] || job.contractType || '—'}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDate((job as unknown as { createdAt: string }).createdAt)}
              </span>
            </div>

            {/* Salary */}
            {(job.salaryMin || job.salaryMax) && (
              <p className="mt-2 text-sm font-medium text-primary">
                {formatSalary(job.salaryMin ?? undefined, job.salaryMax ?? undefined, 'XOF')}
              </p>
            )}

            {/* Skills */}
            <div className="flex flex-wrap gap-1 mt-3">
              {job.skills.slice(0, 4).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {job.skills.length > 4 && (
                <Badge variant="secondary" className="text-xs">
                  +{job.skills.length - 4}
                </Badge>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-3">
              <Link href={`/dashboard/jobs/${job.id}`}>
                <Button size="sm">
                  Voir l&apos;offre
                  <ExternalLink className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={onSave}>
                <BookmarkPlus className="w-4 h-4 mr-1" />
                Sauvegarder
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Filter Sidebar Component
function FilterSidebar({
  filters,
  setFilters,
  onClear,
}: {
  filters: Record<string, string[]>;
  setFilters: (f: Record<string, string[]>) => void;
  onClear: () => void;
}) {
  const toggleFilter = (category: string, value: string) => {
    const current = filters[category] || [];
    const newValues = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    setFilters({
      ...filters,
      [category]: newValues,
    });
  };

  const hasFilters = Object.values(filters).some((arr) => arr.length > 0);

  return (
    <div className="space-y-6">
      {/* Clear filters */}
      {hasFilters && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Filtres actifs</span>
          <Button variant="ghost" size="sm" onClick={onClear}>
            <X className="w-4 h-4 mr-1" />
            Effacer
          </Button>
        </div>
      )}

      {/* Contract Type */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Type de contrat</h4>
        <div className="space-y-2">
          {Object.entries(CONTRACT_LABELS).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.contractType?.includes(key) || false}
                onChange={() => toggleFilter("contractType", key)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Expérience</h4>
        <div className="space-y-2">
          {Object.entries(EXPERIENCE_LABELS).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.experienceLevel?.includes(key) || false}
                onChange={() => toggleFilter("experienceLevel", key)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Remote */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Lieu de travail</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.remote?.includes("true") || false}
              onChange={() => toggleFilter("remote", "true")}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-600">Télétravail possible</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.remote?.includes("false") || false}
              onChange={() => toggleFilter("remote", "false")}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-600">Sur site uniquement</span>
          </label>
        </div>
      </div>

      {/* Location */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Pays</h4>
        <div className="space-y-2">
          {["Côte d'Ivoire", "Sénégal", "Maroc", "Cameroun"].map((country) => (
            <label key={country} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.country?.includes(country) || false}
                onChange={() => toggleFilter("country", country)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600">{country}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = useState<"relevance" | "date" | "salary">("relevance");

  // Fetch jobs from API
  const { data: jobsData } = useJobs({
    search: searchQuery || undefined,
    city: locationQuery || undefined,
  });
  const apiJobs: JobOffer[] = (jobsData?.items ?? []) as unknown as JobOffer[];

  // Filter jobs client-side for additional filters
  const filteredJobs = apiJobs.filter((job) => {
    // Contract type filter
    if (filters.contractType?.length > 0) {
      if (!filters.contractType.includes(job.contractType ?? '')) return false;
    }

    // Experience level filter
    if (filters.experienceLevel?.length > 0) {
      if (!filters.experienceLevel.includes(job.experienceLevel ?? '')) return false;
    }

    // Remote filter
    if (filters.remote?.length > 0) {
      const remoteValue = job.isRemote.toString();
      if (!filters.remote.includes(remoteValue)) return false;
    }

    return true;
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "salary":
        return (b.salaryMax || 0) - (a.salaryMax || 0);
      case "relevance":
      default:
        // Featured first, then by match score
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return (b.matchScore || 0) - (a.matchScore || 0);
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Offres d&apos;emploi</h1>
          <p className="text-gray-600">
            {sortedJobs.length} offre{sortedJobs.length > 1 ? "s" : ""} trouvée{sortedJobs.length > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualiser
          </Button>
          <Button variant="outline" size="sm">
            <Heart className="w-4 h-4 mr-2" />
            Mes favoris
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Titre, mot-clé, compétence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Ville, pays..."
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="md:w-auto">
              <Search className="w-4 h-4 mr-2" />
              Rechercher
            </Button>
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filtres
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar - Filters */}
        <div className={`lg:block ${showFilters ? "block" : "hidden"}`}>
          <Card>
            <CardContent className="p-4">
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                onClear={() => setFilters({})}
              />
            </CardContent>
          </Card>
        </div>

        {/* Job List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Sort */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Trier par:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-primary focus:border-primary"
              >
                <option value="relevance">Pertinence</option>
                <option value="date">Date de publication</option>
                <option value="salary">Salaire</option>
              </select>
            </div>
          </div>

          {/* Jobs */}
          {sortedJobs.length > 0 ? (
            <div className="space-y-4">
              {sortedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Aucune offre trouvée
                </h3>
                <p className="text-gray-500 mb-4">
                  Modifiez vos critères de recherche ou créez une alerte emploi
                </p>
                <Button variant="outline">
                  Créer une alerte emploi
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Load more */}
          {sortedJobs.length > 0 && (
            <div className="text-center">
              <Button variant="outline">
                Charger plus d&apos;offres
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
