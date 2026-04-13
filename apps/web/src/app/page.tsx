import Link from "next/link";
import { Button } from "@/components/ui";
import {
  FileText,
  Sparkles,
  Target,
  Briefcase,
  Mail,
  MessageSquare,
  Check,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  Shield,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold">
              CV
            </div>
            <span className="text-xl font-bold text-gray-900">CVLab</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="#features"
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              Fonctionnalités
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              Tarifs
            </Link>
            <Link
              href="/jobs"
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              Offres d&apos;emploi
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              Blog
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/auth/signin">
              <Button variant="ghost" size="sm">
                Connexion
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm">
                Commencer gratuitement
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Propulsé par l&apos;Intelligence Artificielle
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Créez votre CV professionnel{" "}
              <span className="text-primary">en quelques minutes</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
              CVLab combine un éditeur visuel puissant, l&apos;optimisation IA et un
              matching intelligent avec les offres d&apos;emploi pour accélérer
              votre carrière.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Créer mon CV gratuitement
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Découvrir les fonctionnalités
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white bg-gray-200"
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">+2,500</span>{" "}
                professionnels nous font confiance
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-warning text-warning"
                  />
                ))}
                <span className="ml-1 text-sm font-medium text-gray-900">
                  4.9/5
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary-100 to-primary-50 opacity-30"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Tout ce dont vous avez besoin pour décrocher votre emploi
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Une plateforme complète qui vous accompagne de la création de
              votre CV jusqu&apos;à la préparation de vos entretiens.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Éditeur de CV Visuel
              </h3>
              <p className="mt-2 text-gray-600">
                10+ templates professionnels personnalisables. Modifiez
                couleurs, polices et mise en page en temps réel.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Optimisation IA
              </h3>
              <p className="mt-2 text-gray-600">
                Notre IA améliore vos descriptions, suggère des mots-clés et
                quantifie vos réalisations pour maximiser l&apos;impact.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Score ATS & Red Flags
              </h3>
              <p className="mt-2 text-gray-600">
                Analysez votre CV comme un recruteur. Identifiez les points
                faibles et les éléments qui bloquent les ATS.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Matching Offres d&apos;Emploi
              </h3>
              <p className="mt-2 text-gray-600">
                Découvrez les offres qui correspondent à votre profil. Score de
                compatibilité et candidature en 1 clic.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Lettres de Motivation
              </h3>
              <p className="mt-2 text-gray-600">
                Générez des lettres personnalisées et contextuelles en quelques
                secondes grâce à l&apos;IA.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Préparation Entretiens
              </h3>
              <p className="mt-2 text-gray-600">
                Simulez des entretiens avec notre IA. Recevez des questions
                personnalisées et des feedbacks détaillés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Users className="h-8 w-8 text-white/80" />
              </div>
              <div className="mt-4 text-4xl font-bold text-white">2,500+</div>
              <div className="mt-1 text-sm text-white/80">
                Utilisateurs actifs
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <FileText className="h-8 w-8 text-white/80" />
              </div>
              <div className="mt-4 text-4xl font-bold text-white">10,000+</div>
              <div className="mt-1 text-sm text-white/80">CV créés</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Briefcase className="h-8 w-8 text-white/80" />
              </div>
              <div className="mt-4 text-4xl font-bold text-white">5,000+</div>
              <div className="mt-1 text-sm text-white/80">
                Offres d&apos;emploi
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white/80" />
              </div>
              <div className="mt-4 text-4xl font-bold text-white">85%</div>
              <div className="mt-1 text-sm text-white/80">
                Taux de satisfaction
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-28 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Des tarifs adaptés à votre budget
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Payez uniquement pour ce que vous utilisez. Pas d&apos;abonnement,
              pas d&apos;engagement.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-4">
            {/* Plan Découverte */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-gray-900">Découverte</h3>
              <p className="mt-2 text-sm text-gray-600">
                Pour tester la plateforme
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">1 000</span>
                <span className="text-lg text-gray-600"> FCFA</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">20 crédits</p>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />2 CV complets
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />1 analyse ATS
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Export PDF
                </li>
              </ul>

              <Link href="/auth/signup" className="mt-8 block">
                <Button variant="outline" className="w-full">
                  Commencer
                </Button>
              </Link>
            </div>

            {/* Plan Standard */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-gray-900">Standard</h3>
              <p className="mt-2 text-sm text-gray-600">
                Pour une recherche active
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">2 500</span>
                <span className="text-lg text-gray-600"> FCFA</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">60 crédits</p>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />6 CV complets
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />5 analyses ATS
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />5 lettres motivation
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Matching offres
                </li>
              </ul>

              <Link href="/auth/signup" className="mt-8 block">
                <Button variant="outline" className="w-full">
                  Choisir Standard
                </Button>
              </Link>
            </div>

            {/* Plan Pro - Recommandé */}
            <div className="relative rounded-2xl border-2 border-primary bg-white p-8 shadow-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-white">
                  Recommandé
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Pro</h3>
              <p className="mt-2 text-sm text-gray-600">
                Pour maximiser vos chances
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">5 000</span>
                <span className="text-lg text-gray-600"> FCFA</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">150 crédits</p>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  15 CV complets
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  15 analyses ATS
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  20 lettres motivation
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />5 simulations
                  entretien
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Alertes emploi
                </li>
              </ul>

              <Link href="/auth/signup" className="mt-8 block">
                <Button className="w-full">Choisir Pro</Button>
              </Link>
            </div>

            {/* Plan Premium */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-gray-900">Premium</h3>
              <p className="mt-2 text-sm text-gray-600">
                Pour les professionnels
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">10 000</span>
                <span className="text-lg text-gray-600"> FCFA</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">400 crédits</p>

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  CV illimités
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Analyses illimitées
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Tout inclus
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Support prioritaire
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 text-success" />
                  Templates exclusifs
                </li>
              </ul>

              <Link href="/auth/signup" className="mt-8 block">
                <Button variant="outline" className="w-full">
                  Choisir Premium
                </Button>
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-600">
              Paiement sécurisé par{" "}
              <span className="font-semibold">CinetPay</span>
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-500">
              <span>Orange Money</span>
              <span>•</span>
              <span>MTN Money</span>
              <span>•</span>
              <span>Wave</span>
              <span>•</span>
              <span>Moov Money</span>
              <span>•</span>
              <span>Visa/Mastercard</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center sm:px-16 sm:py-20">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Prêt à booster votre carrière ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Rejoignez des milliers de professionnels qui ont déjà transformé
              leur recherche d&apos;emploi avec CVLab.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-gray-100"
                >
                  Créer mon compte gratuit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Background Pattern */}
            <div
              className="absolute inset-0 -z-10 opacity-10"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold">
                  CV
                </div>
                <span className="text-xl font-bold text-gray-900">CVLab</span>
              </Link>
              <p className="mt-4 text-sm text-gray-600">
                La plateforme tout-en-un pour accélérer votre carrière en
                Afrique de l&apos;Ouest.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Shield className="h-4 w-4 text-success" />
                <span className="text-sm text-gray-600">
                  Paiement 100% sécurisé
                </span>
              </div>
            </div>

            {/* Produit */}
            <div>
              <h4 className="font-semibold text-gray-900">Produit</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/cv-builder"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Éditeur de CV
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cv-analyzer"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Analyse CV
                  </Link>
                </li>
                <li>
                  <Link
                    href="/jobs"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Offres d&apos;emploi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cover-letter"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Lettres de motivation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Ressources */}
            <div>
              <h4 className="font-semibold text-gray-900">Ressources</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Blog carrière
                  </Link>
                </li>
                <li>
                  <Link
                    href="/templates"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Templates CV
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Légal */}
            <div>
              <h4 className="font-semibold text-gray-900">Légal</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Conditions d&apos;utilisation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookies"
                    className="text-sm text-gray-600 hover:text-primary"
                  >
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} CVLab. Tous droits réservés. Fait
              avec ❤️ à Abidjan.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
