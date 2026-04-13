"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TiptapLink from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Highlight from "@tiptap/extension-highlight";
import {
  ArrowLeft,
  Save,
  Eye,
  Clock,
  Calendar,
  Target,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Code,
  Link as LinkIcon,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
  Highlighter,
  Globe,
  Share2,
  FileText,
  Hash,
  Search,
  TrendingUp,
  BarChart3,
  Info,
  Loader2,
  Upload,
  X,
  Plus,
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";

// Types pour le SEO
interface SEOAnalysis {
  score: number;
  checks: {
    id: string;
    label: string;
    status: "success" | "warning" | "error";
    message: string;
    weight: number;
  }[];
}

interface OpenGraphData {
  title: string;
  description: string;
  image: string;
}

interface ArticleData {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  openGraph: OpenGraphData;
  status: "draft" | "published" | "scheduled";
  scheduledAt?: string;
}

// Catégories disponibles
const categories = [
  "Conseils CV",
  "Entretien",
  "Marché emploi",
  "Réseaux sociaux",
  "Carrière",
  "Formations",
];

// Composant Toolbar de l'éditeur
function EditorToolbar({ editor }: { editor: ReturnType<typeof useEditor> }) {
  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt("URL de l'image:");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setLink = () => {
    const url = window.prompt("URL du lien:");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 p-2 bg-gray-50">
      {/* Undo/Redo */}
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
        title="Annuler"
      >
        <Undo className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
        title="Refaire"
      >
        <Redo className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Headings */}
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("heading", { level: 1 }) ? "bg-gray-200" : ""
        }`}
        title="Titre 1"
      >
        <Heading1 className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("heading", { level: 2 }) ? "bg-gray-200" : ""
        }`}
        title="Titre 2"
      >
        <Heading2 className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("heading", { level: 3 }) ? "bg-gray-200" : ""
        }`}
        title="Titre 3"
      >
        <Heading3 className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Text formatting */}
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("bold") ? "bg-gray-200" : ""
        }`}
        title="Gras"
      >
        <Bold className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("italic") ? "bg-gray-200" : ""
        }`}
        title="Italique"
      >
        <Italic className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("underline") ? "bg-gray-200" : ""
        }`}
        title="Souligné"
      >
        <UnderlineIcon className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("strike") ? "bg-gray-200" : ""
        }`}
        title="Barré"
      >
        <Strikethrough className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHighlight().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("highlight") ? "bg-gray-200" : ""
        }`}
        title="Surligner"
      >
        <Highlighter className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Alignment */}
      <button
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive({ textAlign: "left" }) ? "bg-gray-200" : ""
        }`}
        title="Aligner à gauche"
      >
        <AlignLeft className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive({ textAlign: "center" }) ? "bg-gray-200" : ""
        }`}
        title="Centrer"
      >
        <AlignCenter className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive({ textAlign: "right" }) ? "bg-gray-200" : ""
        }`}
        title="Aligner à droite"
      >
        <AlignRight className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Lists */}
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("bulletList") ? "bg-gray-200" : ""
        }`}
        title="Liste à puces"
      >
        <List className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("orderedList") ? "bg-gray-200" : ""
        }`}
        title="Liste numérotée"
      >
        <ListOrdered className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Quote & Code */}
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("blockquote") ? "bg-gray-200" : ""
        }`}
        title="Citation"
      >
        <Quote className="h-4 w-4" />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("codeBlock") ? "bg-gray-200" : ""
        }`}
        title="Bloc de code"
      >
        <Code className="h-4 w-4" />
      </button>

      <div className="w-px h-6 bg-gray-300 mx-1" />

      {/* Link & Image */}
      <button
        onClick={setLink}
        className={`p-2 rounded hover:bg-gray-200 ${
          editor.isActive("link") ? "bg-gray-200" : ""
        }`}
        title="Ajouter un lien"
      >
        <LinkIcon className="h-4 w-4" />
      </button>
      <button
        onClick={addImage}
        className="p-2 rounded hover:bg-gray-200"
        title="Ajouter une image"
      >
        <ImageIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

// Composant Score SEO
function SEOScorePanel({
  analysis,
  isOpen,
  onToggle,
}: {
  analysis: SEOAnalysis;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getStatusIcon = (status: "success" | "warning" | "error") => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  return (
    <Card>
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${getScoreBg(analysis.score)}`}>
            <span className="text-white font-bold">{analysis.score}</span>
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900">Score SEO</h3>
            <p className={`text-sm ${getScoreColor(analysis.score)}`}>
              {analysis.score >= 80
                ? "Excellent"
                : analysis.score >= 60
                ? "À améliorer"
                : "Problèmes détectés"}
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-400" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-gray-200 p-4 space-y-3">
          {analysis.checks.map((check) => (
            <div
              key={check.id}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50"
            >
              {getStatusIcon(check.status)}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{check.label}</p>
                <p className="text-xs text-gray-500">{check.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export default function NewBlogPostPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"content" | "seo" | "social">("content");
  const [showSEOPanel, setShowSEOPanel] = useState(true);
  const [tagInput, setTagInput] = useState("");

  // Article Data
  const [article, setArticle] = useState<ArticleData>({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    category: "",
    tags: [],
    featuredImage: "",
    seoTitle: "",
    seoDescription: "",
    focusKeyword: "",
    secondaryKeywords: [],
    canonicalUrl: "",
    openGraph: {
      title: "",
      description: "",
      image: "",
    },
    status: "draft",
  });

  // TipTap Editor
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      TiptapLink.configure({
        openOnClick: false,
      }),
      Placeholder.configure({
        placeholder: "Commencez à écrire votre article...",
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Underline,
      Highlight,
    ],
    content: "",
    onUpdate: ({ editor }) => {
      setArticle((prev) => ({ ...prev, content: editor.getHTML() }));
    },
  });

  // Generate slug from title
  useEffect(() => {
    if (article.title && !article.slug) {
      const slug = article.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setArticle((prev) => ({ ...prev, slug }));
    }
  }, [article.title, article.slug]);

  // Auto-fill SEO fields
  useEffect(() => {
    if (article.title && !article.seoTitle) {
      setArticle((prev) => ({ ...prev, seoTitle: article.title }));
    }
  }, [article.title, article.seoTitle]);

  // Calculate SEO Score
  const calculateSEOScore = useCallback((): SEOAnalysis => {
    const checks: SEOAnalysis["checks"] = [];
    let totalScore = 0;
    let totalWeight = 0;

    // 1. Title SEO (15%)
    const titleLength = article.seoTitle.length;
    if (titleLength >= 50 && titleLength <= 60) {
      checks.push({
        id: "title-length",
        label: "Longueur du titre SEO",
        status: "success",
        message: `Parfait ! ${titleLength} caractères (idéal: 50-60)`,
        weight: 15,
      });
      totalScore += 15;
    } else if (titleLength > 0 && (titleLength >= 40 || titleLength <= 70)) {
      checks.push({
        id: "title-length",
        label: "Longueur du titre SEO",
        status: "warning",
        message: `${titleLength} caractères (recommandé: 50-60)`,
        weight: 15,
      });
      totalScore += 10;
    } else {
      checks.push({
        id: "title-length",
        label: "Longueur du titre SEO",
        status: "error",
        message: titleLength === 0 ? "Titre SEO manquant" : `${titleLength} caractères (recommandé: 50-60)`,
        weight: 15,
      });
    }
    totalWeight += 15;

    // 2. Meta Description (15%)
    const descLength = article.seoDescription.length;
    if (descLength >= 150 && descLength <= 160) {
      checks.push({
        id: "meta-desc",
        label: "Meta description",
        status: "success",
        message: `Parfait ! ${descLength} caractères (idéal: 150-160)`,
        weight: 15,
      });
      totalScore += 15;
    } else if (descLength > 0 && (descLength >= 120 || descLength <= 180)) {
      checks.push({
        id: "meta-desc",
        label: "Meta description",
        status: "warning",
        message: `${descLength} caractères (recommandé: 150-160)`,
        weight: 15,
      });
      totalScore += 10;
    } else {
      checks.push({
        id: "meta-desc",
        label: "Meta description",
        status: "error",
        message: descLength === 0 ? "Meta description manquante" : `${descLength} caractères`,
        weight: 15,
      });
    }
    totalWeight += 15;

    // 3. Focus Keyword (20%)
    if (article.focusKeyword) {
      const keywordInTitle = article.seoTitle.toLowerCase().includes(article.focusKeyword.toLowerCase());
      const keywordInContent = article.content.toLowerCase().includes(article.focusKeyword.toLowerCase());
      const keywordInDesc = article.seoDescription.toLowerCase().includes(article.focusKeyword.toLowerCase());

      if (keywordInTitle && keywordInContent && keywordInDesc) {
        checks.push({
          id: "focus-keyword",
          label: "Mot-clé principal",
          status: "success",
          message: "Présent dans le titre, le contenu et la meta description",
          weight: 20,
        });
        totalScore += 20;
      } else if (keywordInTitle || keywordInContent) {
        checks.push({
          id: "focus-keyword",
          label: "Mot-clé principal",
          status: "warning",
          message: "Ajoutez le mot-clé dans plus d'endroits",
          weight: 20,
        });
        totalScore += 12;
      } else {
        checks.push({
          id: "focus-keyword",
          label: "Mot-clé principal",
          status: "error",
          message: "Le mot-clé n'est pas utilisé efficacement",
          weight: 20,
        });
      }
    } else {
      checks.push({
        id: "focus-keyword",
        label: "Mot-clé principal",
        status: "error",
        message: "Définissez un mot-clé principal",
        weight: 20,
      });
    }
    totalWeight += 20;

    // 4. Content Length (15%)
    const wordCount = article.content.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
    if (wordCount >= 1500) {
      checks.push({
        id: "content-length",
        label: "Longueur du contenu",
        status: "success",
        message: `Excellent ! ${wordCount} mots (recommandé: 1500+)`,
        weight: 15,
      });
      totalScore += 15;
    } else if (wordCount >= 800) {
      checks.push({
        id: "content-length",
        label: "Longueur du contenu",
        status: "warning",
        message: `${wordCount} mots (recommandé: 1500+ pour un meilleur SEO)`,
        weight: 15,
      });
      totalScore += 10;
    } else {
      checks.push({
        id: "content-length",
        label: "Longueur du contenu",
        status: "error",
        message: `${wordCount} mots (minimum recommandé: 800)`,
        weight: 15,
      });
      totalScore += Math.max(0, (wordCount / 800) * 5);
    }
    totalWeight += 15;

    // 5. Headings Structure (10%)
    const hasH1 = article.content.includes("<h1");
    const hasH2 = article.content.includes("<h2");
    if (hasH2 && !hasH1) {
      checks.push({
        id: "headings",
        label: "Structure des titres",
        status: "success",
        message: "Bonne structure avec des sous-titres H2",
        weight: 10,
      });
      totalScore += 10;
    } else if (hasH2) {
      checks.push({
        id: "headings",
        label: "Structure des titres",
        status: "warning",
        message: "Évitez les H1 multiples (titre principal suffit)",
        weight: 10,
      });
      totalScore += 6;
    } else {
      checks.push({
        id: "headings",
        label: "Structure des titres",
        status: "error",
        message: "Ajoutez des sous-titres H2 pour structurer le contenu",
        weight: 10,
      });
    }
    totalWeight += 10;

    // 6. Internal Links (10%)
    const internalLinks = (article.content.match(/href="\/[^"]*"/g) || []).length;
    if (internalLinks >= 2) {
      checks.push({
        id: "internal-links",
        label: "Liens internes",
        status: "success",
        message: `${internalLinks} liens internes trouvés`,
        weight: 10,
      });
      totalScore += 10;
    } else if (internalLinks === 1) {
      checks.push({
        id: "internal-links",
        label: "Liens internes",
        status: "warning",
        message: "Ajoutez plus de liens vers d'autres articles",
        weight: 10,
      });
      totalScore += 5;
    } else {
      checks.push({
        id: "internal-links",
        label: "Liens internes",
        status: "error",
        message: "Aucun lien interne (recommandé: 2-3 minimum)",
        weight: 10,
      });
    }
    totalWeight += 10;

    // 7. Images (10%)
    const images = (article.content.match(/<img/g) || []).length;
    const imagesWithAlt = (article.content.match(/<img[^>]*alt="[^"]+"/g) || []).length;
    if (images > 0 && images === imagesWithAlt) {
      checks.push({
        id: "images",
        label: "Images optimisées",
        status: "success",
        message: `${images} image(s) avec texte alternatif`,
        weight: 10,
      });
      totalScore += 10;
    } else if (images > 0) {
      checks.push({
        id: "images",
        label: "Images optimisées",
        status: "warning",
        message: "Certaines images manquent de texte alternatif",
        weight: 10,
      });
      totalScore += 5;
    } else {
      checks.push({
        id: "images",
        label: "Images optimisées",
        status: "error",
        message: "Ajoutez au moins une image à votre article",
        weight: 10,
      });
    }
    totalWeight += 10;

    // 8. URL Slug (5%)
    if (article.slug && article.slug.length <= 60 && !article.slug.includes("--")) {
      checks.push({
        id: "slug",
        label: "URL optimisée",
        status: "success",
        message: "URL courte et lisible",
        weight: 5,
      });
      totalScore += 5;
    } else if (article.slug) {
      checks.push({
        id: "slug",
        label: "URL optimisée",
        status: "warning",
        message: "URL trop longue ou mal formatée",
        weight: 5,
      });
      totalScore += 3;
    } else {
      checks.push({
        id: "slug",
        label: "URL optimisée",
        status: "error",
        message: "Définissez une URL personnalisée",
        weight: 5,
      });
    }
    totalWeight += 5;

    return {
      score: Math.round((totalScore / totalWeight) * 100),
      checks,
    };
  }, [article]);

  const seoAnalysis = calculateSEOScore();

  // Add tag
  const addTag = () => {
    if (tagInput.trim() && !article.tags.includes(tagInput.trim())) {
      setArticle((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  // Remove tag
  const removeTag = (tag: string) => {
    setArticle((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  // Calculate read time
  const readTime = Math.max(
    1,
    Math.ceil(article.content.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length / 200)
  );

  // Save article
  const handleSave = async (status: "draft" | "published") => {
    setIsSaving(true);
    try {
      // API call would go here
      await new Promise((resolve) => setTimeout(resolve, 1000));
      router.push("/admin/blog");
    } catch (error) {
      console.error("Error saving article:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-6 border-b border-gray-200 bg-white px-4 py-3 lg:-mx-6 lg:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/blog">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {article.title || "Nouvel article"}
              </h1>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {readTime} min de lecture
                </span>
                <span>•</span>
                <span
                  className={`flex items-center gap-1 font-medium ${
                    seoAnalysis.score >= 80
                      ? "text-green-600"
                      : seoAnalysis.score >= 60
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  <Target className="h-3.5 w-3.5" />
                  SEO: {seoAnalysis.score}%
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Eye className="mr-2 h-4 w-4" />
              Aperçu
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSave("draft")}
              disabled={isSaving}
            >
              {isSaving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              Brouillon
            </Button>
            <Button size="sm" onClick={() => handleSave("published")} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle className="mr-2 h-4 w-4" />
              )}
              Publier
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <Card>
            <CardContent className="p-4">
              <input
                type="text"
                value={article.title}
                onChange={(e) => setArticle((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Titre de l'article"
                className="w-full text-2xl font-bold text-gray-900 placeholder:text-gray-400 outline-none"
              />
              <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                <Globe className="h-4 w-4" />
                <span>cvlab.ci/blog/</span>
                <input
                  type="text"
                  value={article.slug}
                  onChange={(e) => setArticle((prev) => ({ ...prev, slug: e.target.value }))}
                  placeholder="url-de-article"
                  className="flex-1 text-gray-900 outline-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("content")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "content"
                  ? "border-b-2 border-cyan-500 text-cyan-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Contenu
            </button>
            <button
              onClick={() => setActiveTab("seo")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "seo"
                  ? "border-b-2 border-cyan-500 text-cyan-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              SEO
            </button>
            <button
              onClick={() => setActiveTab("social")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "social"
                  ? "border-b-2 border-cyan-500 text-cyan-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Réseaux sociaux
            </button>
          </div>

          {/* Content Tab */}
          {activeTab === "content" && (
            <Card>
              <EditorToolbar editor={editor} />
              <div className="p-4">
                <EditorContent
                  editor={editor}
                  className="prose prose-sm max-w-none min-h-[400px] focus:outline-none [&_.ProseMirror]:min-h-[400px] [&_.ProseMirror]:outline-none [&_.ProseMirror_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)] [&_.ProseMirror_p.is-editor-empty:first-child]:before:text-gray-400 [&_.ProseMirror_p.is-editor-empty:first-child]:before:float-left [&_.ProseMirror_p.is-editor-empty:first-child]:before:pointer-events-none"
                />
              </div>
            </Card>
          )}

          {/* SEO Tab */}
          {activeTab === "seo" && (
            <Card>
              <CardContent className="p-6 space-y-6">
                {/* Focus Keyword */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Search className="inline h-4 w-4 mr-1" />
                    Mot-clé principal
                  </label>
                  <input
                    type="text"
                    value={article.focusKeyword}
                    onChange={(e) =>
                      setArticle((prev) => ({ ...prev, focusKeyword: e.target.value }))
                    }
                    placeholder="Ex: créer un CV professionnel"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Le mot-clé principal sur lequel vous souhaitez vous positionner
                  </p>
                </div>

                {/* SEO Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre SEO
                  </label>
                  <input
                    type="text"
                    value={article.seoTitle}
                    onChange={(e) =>
                      setArticle((prev) => ({ ...prev, seoTitle: e.target.value }))
                    }
                    placeholder="Titre affiché dans Google"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                  <div className="mt-1 flex justify-between text-xs">
                    <span className="text-gray-500">Idéal: 50-60 caractères</span>
                    <span
                      className={
                        article.seoTitle.length >= 50 && article.seoTitle.length <= 60
                          ? "text-green-600"
                          : "text-gray-500"
                      }
                    >
                      {article.seoTitle.length}/60
                    </span>
                  </div>
                </div>

                {/* Meta Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta description
                  </label>
                  <textarea
                    value={article.seoDescription}
                    onChange={(e) =>
                      setArticle((prev) => ({ ...prev, seoDescription: e.target.value }))
                    }
                    placeholder="Description affichée dans les résultats Google"
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                  <div className="mt-1 flex justify-between text-xs">
                    <span className="text-gray-500">Idéal: 150-160 caractères</span>
                    <span
                      className={
                        article.seoDescription.length >= 150 &&
                        article.seoDescription.length <= 160
                          ? "text-green-600"
                          : "text-gray-500"
                      }
                    >
                      {article.seoDescription.length}/160
                    </span>
                  </div>
                </div>

                {/* Preview SERP */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aperçu dans Google
                  </label>
                  <div className="rounded-lg border border-gray-200 p-4 bg-white">
                    <p className="text-sm text-green-700">
                      cvlab.ci/blog/{article.slug || "url-article"}
                    </p>
                    <p className="text-lg text-blue-600 hover:underline cursor-pointer">
                      {article.seoTitle || "Titre de votre article"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {article.seoDescription ||
                        "Votre meta description apparaîtra ici..."}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Social Tab */}
          {activeTab === "social" && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <Share2 className="h-4 w-4" />
                  <span>Personnalisez l'apparence lors du partage sur les réseaux sociaux</span>
                </div>

                {/* OG Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre Open Graph (Facebook/LinkedIn)
                  </label>
                  <input
                    type="text"
                    value={article.openGraph.title}
                    onChange={(e) =>
                      setArticle((prev) => ({
                        ...prev,
                        openGraph: { ...prev.openGraph, title: e.target.value },
                      }))
                    }
                    placeholder={article.title || "Titre pour les réseaux sociaux"}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                {/* OG Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description Open Graph
                  </label>
                  <textarea
                    value={article.openGraph.description}
                    onChange={(e) =>
                      setArticle((prev) => ({
                        ...prev,
                        openGraph: { ...prev.openGraph, description: e.target.value },
                      }))
                    }
                    placeholder={article.excerpt || "Description pour les réseaux sociaux"}
                    rows={2}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                {/* Preview Card */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aperçu Facebook
                  </label>
                  <div className="rounded-lg border border-gray-200 overflow-hidden max-w-md">
                    <div className="h-40 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                      <ImageIcon className="h-12 w-12 text-white/50" />
                    </div>
                    <div className="p-3 bg-gray-50">
                      <p className="text-xs text-gray-500 uppercase">cvlab.ci</p>
                      <p className="font-semibold text-gray-900">
                        {article.openGraph.title || article.title || "Titre de l'article"}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {article.openGraph.description ||
                          article.excerpt ||
                          "Description de l'article..."}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* SEO Score Panel */}
          <SEOScorePanel
            analysis={seoAnalysis}
            isOpen={showSEOPanel}
            onToggle={() => setShowSEOPanel(!showSEOPanel)}
          />

          {/* Category & Tags */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold text-gray-900">Organisation</h3>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={article.category}
                  onChange={(e) =>
                    setArticle((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    placeholder="Ajouter un tag"
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                  <Button variant="outline" size="sm" onClick={addTag}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-700"
                      >
                        <Hash className="h-3 w-3" />
                        {tag}
                        <button
                          onClick={() => removeTag(tag)}
                          className="ml-1 hover:text-cyan-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Featured Image */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Image à la une</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-cyan-500 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Cliquez ou glissez une image
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  PNG, JPG jusqu'à 2MB
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Excerpt */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Extrait</h3>
              <textarea
                value={article.excerpt}
                onChange={(e) =>
                  setArticle((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                placeholder="Résumé de l'article affiché sur la page blog"
                rows={3}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
