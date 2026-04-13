import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Démarrage du seeding...\n");

  // ============================================
  // 1. CRÉER LE COMPTE ADMIN
  // ============================================
  const adminEmail = "admin@cvlab.ci";
  const adminPassword = "Admin@2024!";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log("✅ Compte admin existe déjà:", adminEmail);
  } else {
    const hashedPassword = await hash(adminPassword, 12);

    const admin = await prisma.user.create({
      data: {
        name: "Administrateur CVLab",
        email: adminEmail,
        password: hashedPassword,
        role: "ADMIN",
        credits: 9999,
        emailVerified: new Date(),
      },
    });

    // Créer l'historique de crédits
    await prisma.creditHistory.create({
      data: {
        userId: admin.id,
        amount: 9999,
        balance: 9999,
        type: "BONUS",
        description: "Crédits administrateur",
      },
    });

    // Notification de bienvenue
    await prisma.notification.create({
      data: {
        userId: admin.id,
        title: "Bienvenue Administrateur !",
        message: "Votre compte administrateur a été créé avec succès.",
        type: "SUCCESS",
      },
    });

    console.log("✅ Compte ADMIN créé:");
    console.log("   📧 Email:", adminEmail);
    console.log("   🔑 Mot de passe:", adminPassword);
    console.log("   👤 Rôle: ADMIN");
    console.log("   💰 Crédits: 9999\n");
  }

  // ============================================
  // 2. CRÉER UN COMPTE UTILISATEUR TEST
  // ============================================
  const testEmail = "test@cvlab.ci";
  const testPassword = "Test@2024!";

  const existingTest = await prisma.user.findUnique({
    where: { email: testEmail },
  });

  if (existingTest) {
    console.log("✅ Compte test existe déjà:", testEmail);
  } else {
    const hashedTestPassword = await hash(testPassword, 12);

    const testUser = await prisma.user.create({
      data: {
        name: "Utilisateur Test",
        email: testEmail,
        password: hashedTestPassword,
        role: "USER",
        credits: 50,
        emailVerified: new Date(),
      },
    });

    await prisma.creditHistory.create({
      data: {
        userId: testUser.id,
        amount: 50,
        balance: 50,
        type: "BONUS",
        description: "Crédits de test",
      },
    });

    await prisma.notification.create({
      data: {
        userId: testUser.id,
        title: "Bienvenue sur CVLab !",
        message: "Vous avez reçu 50 crédits gratuits pour tester la plateforme.",
        type: "SUCCESS",
        actionUrl: "/dashboard/cvs/new",
      },
    });

    console.log("✅ Compte TEST créé:");
    console.log("   📧 Email:", testEmail);
    console.log("   🔑 Mot de passe:", testPassword);
    console.log("   👤 Rôle: USER");
    console.log("   💰 Crédits: 50\n");
  }

  // ============================================
  // 3. CRÉER LES TEMPLATES CV DE BASE
  // ============================================
  const templates = [
    {
      name: "Modern",
      slug: "modern",
      description: "Design moderne avec sidebar colorée et barres de compétences",
      category: "MODERN" as const,
      isPremium: false,
      thumbnail: "/templates/modern.png",
    },
    {
      name: "Classic",
      slug: "classic",
      description: "Mise en page traditionnelle, idéale pour tous les secteurs",
      category: "PROFESSIONAL" as const,
      isPremium: false,
      thumbnail: "/templates/classic.png",
    },
    {
      name: "Minimal",
      slug: "minimal",
      description: "Design épuré et minimaliste, focus sur le contenu",
      category: "MINIMAL" as const,
      isPremium: false,
      thumbnail: "/templates/minimal.png",
    },
    {
      name: "Creative",
      slug: "creative",
      description: "Design créatif avec timeline et effets visuels",
      category: "CREATIVE" as const,
      isPremium: true,
      thumbnail: "/templates/creative.png",
    },
    {
      name: "ATS Pro",
      slug: "ats-pro",
      description: "100% compatible ATS, optimisé pour les systèmes de recrutement",
      category: "ATS_FRIENDLY" as const,
      isPremium: false,
      thumbnail: "/templates/ats-pro.png",
    },
    {
      name: "Executive",
      slug: "executive",
      description: "Design premium pour les postes de direction",
      category: "EXECUTIVE" as const,
      isPremium: true,
      thumbnail: "/templates/executive.png",
    },
  ];

  for (const template of templates) {
    const existing = await prisma.cVTemplate.findUnique({
      where: { slug: template.slug },
    });

    if (!existing) {
      await prisma.cVTemplate.create({
        data: template,
      });
      console.log(`✅ Template créé: ${template.name}`);
    } else {
      console.log(`⏭️  Template existe: ${template.name}`);
    }
  }

  // ============================================
  // 4. CRÉER QUELQUES OFFRES D'EMPLOI TEST
  // ============================================
  const jobs = [
    {
      title: "Développeur Full Stack",
      company: "TechCorp Abidjan",
      description: "Nous recherchons un développeur Full Stack passionné pour rejoindre notre équipe. Vous travaillerez sur des projets innovants avec les dernières technologies.",
      locationCity: "Abidjan",
      locationCountry: "CI",
      contractType: "CDI" as const,
      experienceLevel: "CONFIRMED" as const,
      salaryMin: 800000,
      salaryMax: 1500000,
      salaryCurrency: "XOF",
      skills: ["JavaScript", "React", "Node.js", "PostgreSQL", "TypeScript"],
      source: "manual",
      isActive: true,
      isFeatured: true,
    },
    {
      title: "Chef de Projet Digital",
      company: "Digital Agency CI",
      description: "Pilotez des projets digitaux de A à Z pour nos clients grands comptes. Gestion d'équipe et relation client.",
      locationCity: "Abidjan",
      locationCountry: "CI",
      contractType: "CDI" as const,
      experienceLevel: "SENIOR" as const,
      salaryMin: 1200000,
      salaryMax: 2000000,
      salaryCurrency: "XOF",
      skills: ["Gestion de projet", "Agile", "Communication", "Leadership"],
      source: "manual",
      isActive: true,
      isFeatured: false,
    },
    {
      title: "Comptable Junior",
      company: "Finance Plus",
      description: "Rejoignez notre équipe comptable. Formation assurée. Poste évolutif.",
      locationCity: "Dakar",
      locationCountry: "SN",
      contractType: "CDI" as const,
      experienceLevel: "JUNIOR" as const,
      salaryMin: 400000,
      salaryMax: 600000,
      salaryCurrency: "XOF",
      skills: ["Comptabilité", "Excel", "OHADA", "Sage"],
      source: "manual",
      isActive: true,
      isFeatured: false,
    },
    {
      title: "Stage Marketing Digital",
      company: "StartUp Labs",
      description: "Stage de 6 mois en marketing digital. Réseaux sociaux, SEO, campagnes publicitaires.",
      locationCity: "Abidjan",
      locationCountry: "CI",
      contractType: "STAGE" as const,
      experienceLevel: "JUNIOR" as const,
      salaryMin: 100000,
      salaryMax: 150000,
      salaryCurrency: "XOF",
      skills: ["Marketing", "Réseaux sociaux", "Canva", "Google Ads"],
      source: "manual",
      isActive: true,
      isFeatured: false,
    },
  ];

  for (const job of jobs) {
    const existing = await prisma.jobOffer.findFirst({
      where: {
        title: job.title,
        company: job.company,
      },
    });

    if (!existing) {
      await prisma.jobOffer.create({
        data: job,
      });
      console.log(`✅ Offre créée: ${job.title} - ${job.company}`);
    } else {
      console.log(`⏭️  Offre existe: ${job.title}`);
    }
  }

  console.log("\n🎉 Seeding terminé avec succès !\n");
  console.log("═══════════════════════════════════════════════");
  console.log("COMPTES DE CONNEXION");
  console.log("═══════════════════════════════════════════════");
  console.log("\n👑 ADMIN:");
  console.log("   Email: admin@cvlab.ci");
  console.log("   Mot de passe: Admin@2024!");
  console.log("\n👤 UTILISATEUR TEST:");
  console.log("   Email: test@cvlab.ci");
  console.log("   Mot de passe: Test@2024!");
  console.log("\n═══════════════════════════════════════════════\n");
}

main()
  .catch((e) => {
    console.error("❌ Erreur lors du seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
