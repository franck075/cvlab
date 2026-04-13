"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, Badge, Input } from "@/components/ui";
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  Filter,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { useJobs, type JobOffer } from "@/lib/api";

export default function PublicJobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [searchParams, setSearchParams] = useState<{ search?: string; city?: string }>({});

  const { data: jobsData, isLoading: loading } = useJobs(searchParams);
  const jobs: JobOffer[] = jobsData?.items ?? [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({
      search: searchQuery || undefined,
      city: locationFilter || undefined,
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return "Hier";
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaines`;
    return date.toLocaleDateString("fr-FR");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">CV</span>
              </div>
              <span className="font-bold text-xl text-gray-900">CVLab</span>
            </Link>
            <nav className="flex items-center gap-4">
              <Link
                href="/jobs"
                className="text-primary font-medium"
              >
                Offres d&apos;emploi
              </Link>
              <Link
                href="/blog"
                className="text-gray-600 hover:text-gray-900"
              >
                Blog
              </Link>
              <Link href="/auth/signin">
                <Button variant="outline" size="sm">
                  Connexion
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">S&apos;inscrire</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-blue-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl font-bold mb-4">
              Trouvez votre prochain emploi
            </h1>
            <p className="text-xl text-blue-100">
              Des milliers d&apos;opportunités en Afrique de l&apos;Ouest
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Titre du poste, compétences..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-0 focus:ring-0"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Ville ou pays..."
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="pl-10 border-0 focus:ring-0"
                />
              </div>
              <Button type="submit" size="lg" className="px-8">
                <Search className="w-4 h-4 mr-2" />
                Rechercher
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 space-y-6">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filtres
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de contrat
                    </label>
                    <div className="space-y-2">
                      {["CDI", "CDD", "Stage", "Freelance"].map((type) => (
                        <label key={type} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300"
                          />
                          <span className="text-sm text-gray-600">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Niveau d&apos;expérience
                    </label>
                    <div className="space-y-2">
                      {["Junior", "Confirmé", "Senior", "Expert"].map((level) => (
                        <label key={level} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300"
                          />
                          <span className="text-sm text-gray-600">{level}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pays
                    </label>
                    <div className="space-y-2">
                      {["Côte d'Ivoire", "Sénégal", "Cameroun", "Mali"].map(
                        (country) => (
                          <label key={country} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="rounded border-gray-300"
                            />
                            <span className="text-sm text-gray-600">
                              {country}
                            </span>
                          </label>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-primary to-blue-700 text-white">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">
                  Créez votre CV professionnel
                </h3>
                <p className="text-sm text-blue-100 mb-4">
                  Boostez vos chances d&apos;être recruté avec un CV optimisé ATS.
                </p>
                <Link href="/auth/signup">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full bg-white text-primary hover:bg-blue-50"
                  >
                    Commencer gratuitement
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </aside>

          {/* Job Listings */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {loading ? "Chargement..." : `${jobs.length} offres trouvées`}
              </p>
              <select className="border rounded-lg px-3 py-2 text-sm">
                <option>Plus récentes</option>
                <option>Salaire décroissant</option>
                <option>Pertinence</option>
              </select>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : jobs.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Aucune offre trouvée
                  </h3>
                  <p className="text-gray-500">
                    Essayez de modifier vos critères de recherche.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Link key={job.id} href={`/jobs/${job.id}`}>
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          {/* Company Logo */}
                          <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            {job.companyLogo ? (
                              <img
                                src={job.companyLogo}
                                alt={job.company}
                                className="w-10 h-10 object-contain"
                              />
                            ) : (
                              <Building2 className="w-6 h-6 text-gray-400" />
                            )}
                          </div>

                          {/* Job Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-semibold text-gray-900 text-lg">
                                  {job.title}
                                </h3>
                                <p className="text-primary font-medium">
                                  {job.company}
                                </p>
                              </div>
                              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.locationCity ?? job.locationCountry}
                              </span>
                              <span className="flex items-center gap-1">
                                <Briefcase className="w-4 h-4" />
                                {job.contractType ?? '—'}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {formatDate(job.createdAt)}
                              </span>
                              {job.salaryMin && (
                                <Badge variant="secondary">{new Intl.NumberFormat('fr-FR').format(job.salaryMin)} FCFA</Badge>
                              )}
                            </div>

                            <p className="text-gray-600 mt-3 line-clamp-2">
                              {job.description}
                            </p>

                            {job.skills && job.skills.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-3">
                                {job.skills.slice(0, 4).map((skill, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                                {job.skills.length > 4 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{job.skills.length - 4}
                                  </Badge>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {jobs.length > 0 && (
              <div className="flex justify-center mt-8">
                <div className="flex gap-2">
                  <Button variant="outline" disabled>
                    Précédent
                  </Button>
                  <Button variant="outline" className="bg-primary text-white">
                    1
                  </Button>
                  <Button variant="outline">2</Button>
                  <Button variant="outline">3</Button>
                  <Button variant="outline">Suivant</Button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CV</span>
                </div>
                <span className="font-bold text-xl">CVLab</span>
              </div>
              <p className="text-gray-400 text-sm">
                La plateforme carrière #1 en Afrique de l&apos;Ouest.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Candidats</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/jobs">Offres d&apos;emploi</Link></li>
                <li><Link href="/auth/signup">Créer un CV</Link></li>
                <li><Link href="/blog">Conseils carrière</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprises</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#">Publier une offre</a></li>
                <li><a href="#">Tarifs</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#">Mentions légales</a></li>
                <li><a href="#">Confidentialité</a></li>
                <li><a href="#">CGU</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} CVLab. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
