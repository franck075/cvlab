"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, CardContent, Badge, Input, Label } from "@/components/ui";
import {
  ArrowLeft,
  Check,
  Sparkles,
  Briefcase,
  GraduationCap,
  Palette,
  Target,
  Loader2,
  LayoutGrid,
  FileCheck,
  Crown,
} from "lucide-react";

// Catégories de filtres
type CategoryFilter = "all" | "professional" | "creative" | "student" | "ats" | "premium";

const categoryFilters: { id: CategoryFilter; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "Tous", icon: LayoutGrid },
  { id: "professional", label: "Professionnel", icon: Briefcase },
  { id: "creative", label: "Créatif", icon: Palette },
  { id: "student", label: "Étudiant", icon: GraduationCap },
  { id: "ats", label: "ATS-Friendly", icon: FileCheck },
  { id: "premium", label: "Premium", icon: Crown },
];

// Available templates
const templates = [
  {
    id: "modern",
    name: "Moderne",
    description: "Design épuré avec une touche de couleur. Idéal pour les secteurs tech et créatifs.",
    category: "MODERN",
    tags: ["professional", "creative", "ats"],
    isPremium: false,
    color: "#0A66C2",
    features: ["ATS-friendly", "Photo optionnelle", "2 colonnes"],
  },
  {
    id: "classic",
    name: "Classique",
    description: "Format traditionnel et professionnel. Parfait pour les secteurs conservateurs.",
    category: "PROFESSIONAL",
    tags: ["professional", "ats"],
    isPremium: false,
    color: "#191919",
    features: ["ATS-optimisé", "Sans photo", "1 colonne"],
  },
  {
    id: "creative",
    name: "Créatif",
    description: "Design audacieux pour se démarquer. Recommandé pour le design et le marketing.",
    category: "CREATIVE",
    tags: ["creative"],
    isPremium: false,
    color: "#057642",
    features: ["Visuel impactant", "Photo incluse", "Icônes colorées"],
  },
  {
    id: "minimal",
    name: "Minimaliste",
    description: "Simplicité et élégance. Laissez votre contenu parler pour vous.",
    category: "MINIMAL",
    tags: ["professional", "student", "ats"],
    isPremium: false,
    color: "#666666",
    features: ["Ultra-léger", "Focus contenu", "Épuré"],
  },
  {
    id: "executive",
    name: "Executive",
    description: "Pour les cadres et dirigeants. Transmet autorité et expérience.",
    category: "EXECUTIVE",
    tags: ["professional", "premium"],
    isPremium: true,
    color: "#1a1a2e",
    features: ["Premium", "Photo pro", "Résumé exécutif"],
  },
  {
    id: "ats-optimized",
    name: "ATS Pro",
    description: "Optimisé à 100% pour les logiciels de recrutement. Maximum de visibilité.",
    category: "ATS_FRIENDLY",
    tags: ["professional", "ats", "premium"],
    isPremium: true,
    color: "#0066cc",
    features: ["Score ATS max", "Mots-clés", "Format standard"],
  },
  {
    id: "student",
    name: "Étudiant",
    description: "Parfait pour les jeunes diplômés et stagiaires. Met en valeur formations et projets.",
    category: "STUDENT",
    tags: ["student", "ats"],
    isPremium: false,
    color: "#6366f1",
    features: ["Pour débutants", "Focus formations", "Projets académiques"],
  },
  {
    id: "freelance",
    name: "Freelance",
    description: "Idéal pour les indépendants et consultants. Présente portfolio et réalisations.",
    category: "CREATIVE",
    tags: ["creative", "professional"],
    isPremium: false,
    color: "#f59e0b",
    features: ["Portfolio", "Témoignages", "Services"],
  },
];

const colors = [
  { name: "LinkedIn Blue", value: "#0A66C2" },
  { name: "Professional Dark", value: "#191919" },
  { name: "Success Green", value: "#057642" },
  { name: "Royal Blue", value: "#1a1a6c" },
  { name: "Burgundy", value: "#722f37" },
  { name: "Teal", value: "#008080" },
];

export default function NewCVPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [cvTitle, setCvTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  // Filtrer les templates selon la catégorie sélectionnée
  const filteredTemplates = useMemo(() => {
    if (activeFilter === "all") return templates;
    if (activeFilter === "premium") return templates.filter((t) => t.isPremium);
    return templates.filter((t) => t.tags.includes(activeFilter));
  }, [activeFilter]);

  const handleCreateCV = async () => {
    if (!selectedTemplate || !cvTitle.trim()) return;

    setIsCreating(true);

    try {
      // TODO: Call API to create CV
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Redirect to editor
      router.push(`/dashboard/cvs/1`); // Will be replaced with actual ID
    } catch (error) {
      console.error("Error creating CV:", error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/cvs">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Créer un nouveau CV</h1>
          <p className="mt-1 text-gray-600">
            Étape {step} sur 2 :{" "}
            {step === 1 ? "Choisissez un template" : "Personnalisez votre CV"}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2">
        <div
          className={`h-2 flex-1 rounded-full ${
            step >= 1 ? "bg-primary" : "bg-gray-200"
          }`}
        />
        <div
          className={`h-2 flex-1 rounded-full ${
            step >= 2 ? "bg-primary" : "bg-gray-200"
          }`}
        />
      </div>

      {/* Step 1: Template Selection */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((filter) => {
              const Icon = filter.icon;
              const isActive = activeFilter === filter.id;
              const count = filter.id === "all"
                ? templates.length
                : filter.id === "premium"
                ? templates.filter((t) => t.isPremium).length
                : templates.filter((t) => t.tags.includes(filter.id)).length;

              return (
                <Button
                  key={filter.id}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className="gap-2"
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <Icon className="h-4 w-4" />
                  {filter.label}
                  <span className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20" : "bg-gray-100"
                  }`}>
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>

          {/* Templates Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Target className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Aucun template trouvé pour cette catégorie</p>
              </div>
            ) : null}
            {filteredTemplates.map((template) => (
              <Card
                key={template.id}
                className={`relative cursor-pointer overflow-hidden transition-all hover:shadow-lg ${
                  selectedTemplate === template.id
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary"
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                {/* Premium Badge */}
                {template.isPremium && (
                  <div className="absolute right-3 top-3 z-10">
                    <Badge variant="warning" className="gap-1">
                      <Sparkles className="h-3 w-3" />
                      Premium
                    </Badge>
                  </div>
                )}

                {/* Selected Indicator */}
                {selectedTemplate === template.id && (
                  <div className="absolute left-3 top-3 z-10">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                      <Check className="h-4 w-4" />
                    </div>
                  </div>
                )}

                {/* Template Preview */}
                <div
                  className="relative h-48 border-b border-gray-200"
                  style={{ backgroundColor: `${template.color}10` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="h-36 w-28 rounded-lg bg-white shadow-lg"
                      style={{ borderTop: `4px solid ${template.color}` }}
                    >
                      <div className="p-3">
                        <div
                          className="h-2.5 w-14 rounded"
                          style={{ backgroundColor: template.color }}
                        />
                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full rounded bg-gray-200" />
                          <div className="h-1.5 w-3/4 rounded bg-gray-200" />
                          <div className="h-1.5 w-5/6 rounded bg-gray-200" />
                        </div>
                        <div className="mt-3 space-y-1">
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-2/3 rounded bg-gray-100" />
                        </div>
                        <div className="mt-3 space-y-1">
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-full rounded bg-gray-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900">{template.name}</h3>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {template.features.map((feature, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Next Button */}
          <div className="flex justify-end">
            <Button
              onClick={() => setStep(2)}
              disabled={!selectedTemplate}
              size="lg"
            >
              Continuer
              <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Customization */}
      {step === 2 && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Form */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                {/* CV Title */}
                <div className="space-y-2">
                  <Label htmlFor="cvTitle">Nom du CV</Label>
                  <Input
                    id="cvTitle"
                    placeholder="Ex: CV Développeur Full-Stack"
                    value={cvTitle}
                    onChange={(e) => setCvTitle(e.target.value)}
                  />
                  <p className="text-xs text-gray-500">
                    Ce nom vous aidera à identifier ce CV parmi vos autres créations
                  </p>
                </div>

                {/* Color Selection */}
                <div className="space-y-3">
                  <Label>Couleur principale</Label>
                  <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => setSelectedColor(color.value)}
                        className={`relative h-10 w-10 rounded-full transition-transform hover:scale-110 ${
                          selectedColor === color.value
                            ? "ring-2 ring-offset-2 ring-primary"
                            : ""
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {selectedColor === color.value && (
                          <Check className="absolute inset-0 m-auto h-5 w-5 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Template Info */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <h4 className="font-medium text-gray-900">Template sélectionné</h4>
                  <p className="mt-1 text-sm text-gray-600">
                    {templates.find((t) => t.id === selectedTemplate)?.name} -{" "}
                    {templates.find((t) => t.id === selectedTemplate)?.description}
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-2 text-sm font-medium text-primary hover:underline"
                  >
                    Changer de template
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Retour
              </Button>
              <Button
                onClick={handleCreateCV}
                disabled={!cvTitle.trim() || isCreating}
                className="flex-1"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Création...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Créer mon CV
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="lg:sticky lg:top-24">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Aperçu</h3>
                <div
                  className="relative mx-auto aspect-[210/297] w-full max-w-[300px] rounded-lg bg-white shadow-lg"
                  style={{ borderTop: `6px solid ${selectedColor}` }}
                >
                  <div className="p-6">
                    {/* Header */}
                    <div
                      className="h-4 w-24 rounded"
                      style={{ backgroundColor: selectedColor }}
                    />
                    <div className="mt-2 h-2 w-32 rounded bg-gray-200" />

                    {/* Section 1 */}
                    <div className="mt-6">
                      <div
                        className="h-2 w-16 rounded"
                        style={{ backgroundColor: selectedColor, opacity: 0.7 }}
                      />
                      <div className="mt-2 space-y-1">
                        <div className="h-1.5 w-full rounded bg-gray-100" />
                        <div className="h-1.5 w-full rounded bg-gray-100" />
                        <div className="h-1.5 w-3/4 rounded bg-gray-100" />
                      </div>
                    </div>

                    {/* Section 2 */}
                    <div className="mt-6">
                      <div
                        className="h-2 w-20 rounded"
                        style={{ backgroundColor: selectedColor, opacity: 0.7 }}
                      />
                      <div className="mt-2 space-y-1">
                        <div className="h-1.5 w-full rounded bg-gray-100" />
                        <div className="h-1.5 w-full rounded bg-gray-100" />
                        <div className="h-1.5 w-5/6 rounded bg-gray-100" />
                      </div>
                    </div>

                    {/* Section 3 */}
                    <div className="mt-6">
                      <div
                        className="h-2 w-14 rounded"
                        style={{ backgroundColor: selectedColor, opacity: 0.7 }}
                      />
                      <div className="mt-2 flex flex-wrap gap-1">
                        <div className="h-4 w-12 rounded bg-gray-100" />
                        <div className="h-4 w-10 rounded bg-gray-100" />
                        <div className="h-4 w-14 rounded bg-gray-100" />
                        <div className="h-4 w-8 rounded bg-gray-100" />
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm text-gray-500">
                  {cvTitle || "Votre nouveau CV"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
