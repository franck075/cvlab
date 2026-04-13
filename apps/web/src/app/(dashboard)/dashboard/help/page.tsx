"use client";

import { useState } from "react";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  HelpCircle,
  Search,
  Book,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  FileText,
  Video,
  Sparkles,
  CreditCard,
  Briefcase,
  Settings,
  ExternalLink,
} from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Toutes", icon: HelpCircle },
    { id: "cv", label: "CV Builder", icon: FileText },
    { id: "jobs", label: "Offres d'emploi", icon: Briefcase },
    { id: "ai", label: "Fonctions IA", icon: Sparkles },
    { id: "credits", label: "Crédits", icon: CreditCard },
    { id: "account", label: "Compte", icon: Settings },
  ];

  const faqs: FAQItem[] = [
    {
      id: "1",
      question: "Comment créer mon premier CV ?",
      answer:
        "Pour créer votre premier CV, cliquez sur 'Nouveau CV' dans le tableau de bord. Choisissez un template, puis remplissez vos informations personnelles, expériences, formations et compétences. Vous pouvez prévisualiser votre CV à tout moment et l'exporter en PDF.",
      category: "cv",
    },
    {
      id: "2",
      question: "Qu'est-ce que le score ATS et pourquoi est-il important ?",
      answer:
        "Le score ATS (Applicant Tracking System) indique la compatibilité de votre CV avec les systèmes de recrutement automatisés utilisés par les entreprises. Un score élevé (>80%) augmente vos chances de passer les premiers filtres automatiques et d'être vu par un recruteur.",
      category: "cv",
    },
    {
      id: "3",
      question: "Comment utiliser les crédits ?",
      answer:
        "Les crédits sont utilisés pour les fonctionnalités premium : amélioration de contenu par IA (2 crédits), génération de lettre de motivation (5 crédits), analyse complète de CV (8 crédits), préparation d'entretien (10 crédits). Vous recevez 5 crédits gratuits à l'inscription.",
      category: "credits",
    },
    {
      id: "4",
      question: "Comment acheter des crédits ?",
      answer:
        "Rendez-vous dans la section 'Crédits' du menu. Choisissez le pack qui vous convient et payez via Mobile Money (Orange Money, MTN MoMo, Wave) ou carte bancaire. Les crédits sont instantanément ajoutés à votre compte.",
      category: "credits",
    },
    {
      id: "5",
      question: "Comment fonctionne l'amélioration de contenu par IA ?",
      answer:
        "Notre IA analyse votre texte et propose une version améliorée plus professionnelle et percutante. Sélectionnez le texte à améliorer (résumé, expérience, etc.) et cliquez sur 'Améliorer avec IA'. Vous pouvez accepter ou rejeter les suggestions.",
      category: "ai",
    },
    {
      id: "6",
      question: "Comment postuler à une offre d'emploi ?",
      answer:
        "Parcourez les offres dans l'onglet 'Offres d'emploi'. Cliquez sur une offre pour voir les détails. Utilisez 'Postuler maintenant' pour être redirigé vers le site de l'entreprise, ou 'Adapter mon CV' pour personnaliser votre CV pour cette offre.",
      category: "jobs",
    },
    {
      id: "7",
      question: "Comment modifier mon mot de passe ?",
      answer:
        "Allez dans Paramètres > Sécurité. Entrez votre mot de passe actuel, puis votre nouveau mot de passe (minimum 8 caractères, avec majuscule, minuscule et chiffre). Confirmez et cliquez sur 'Mettre à jour'.",
      category: "account",
    },
    {
      id: "8",
      question: "Puis-je supprimer mon compte ?",
      answer:
        "Oui, rendez-vous dans Paramètres > Sécurité > Zone de danger. Attention : la suppression est irréversible et toutes vos données (CV, lettres, historique) seront définitivement effacées.",
      category: "account",
    },
    {
      id: "9",
      question: "Comment exporter mon CV en PDF ?",
      answer:
        "Ouvrez votre CV dans l'éditeur, puis cliquez sur 'Exporter' dans la barre d'outils. Votre CV sera téléchargé au format PDF, prêt à être envoyé aux recruteurs.",
      category: "cv",
    },
    {
      id: "10",
      question: "Que faire si le matching indique un faible score ?",
      answer:
        "Un faible score de matching signifie que votre CV ne correspond pas bien à l'offre. Utilisez 'Adapter mon CV' pour ajouter les mots-clés manquants, ajuster vos compétences et personnaliser votre résumé pour cette offre spécifique.",
      category: "jobs",
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Centre d&apos;aide
        </h1>
        <p className="text-gray-600">
          Trouvez rapidement des réponses à vos questions ou contactez notre équipe
        </p>
      </div>

      {/* Recherche */}
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </CardContent>
      </Card>

      {/* Liens rapides */}
      <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Book className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Guide de démarrage</h3>
            <p className="text-sm text-gray-500">
              Apprenez à utiliser CVLab en quelques minutes
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Tutoriels vidéo</h3>
            <p className="text-sm text-gray-500">
              Des vidéos pour maîtriser chaque fonctionnalité
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Chat en direct</h3>
            <p className="text-sm text-gray-500">
              Discutez avec notre équipe support
            </p>
          </CardContent>
        </Card>
      </div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Questions fréquentes
        </h2>

        {/* Catégories */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
              >
                <Icon className="w-4 h-4 mr-1" />
                {cat.label}
              </Button>
            );
          })}
        </div>

        {/* Liste FAQ */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Aucune question ne correspond à votre recherche
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredFAQs.map((faq) => (
              <Card key={faq.id}>
                <CardContent className="p-0">
                  <button
                    onClick={() =>
                      setOpenFAQ(openFAQ === faq.id ? null : faq.id)
                    }
                    className="w-full p-6 flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    {openFAQ === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFAQ === faq.id && (
                    <div className="px-6 pb-6 text-gray-600 border-t pt-4">
                      {faq.answer}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Contact */}
      <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-blue-600 text-white">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">
              Vous ne trouvez pas votre réponse ?
            </h2>
            <p className="text-blue-100">
              Notre équipe support est là pour vous aider
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-blue-100">support@cvlab.ci</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/10 rounded-lg">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium">Téléphone</p>
                <p className="text-blue-100">+225 07 00 00 00 00</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button className="bg-white text-primary hover:bg-blue-50">
              <MessageCircle className="w-4 h-4 mr-2" />
              Démarrer une conversation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
