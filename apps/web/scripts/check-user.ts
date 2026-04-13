import { PrismaClient } from "@prisma/client";
import { compare } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@cvlab.ci";
  const password = "Admin@2024!";

  console.log("🔍 Recherche de l'utilisateur:", email);

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      password: true,
      role: true,
      credits: true,
    },
  });

  if (!user) {
    console.log("❌ Utilisateur non trouvé !");
    return;
  }

  console.log("\n✅ Utilisateur trouvé:");
  console.log("   ID:", user.id);
  console.log("   Email:", user.email);
  console.log("   Nom:", user.name);
  console.log("   Rôle:", user.role);
  console.log("   Crédits:", user.credits);
  console.log("   Mot de passe (hash):", user.password?.substring(0, 20) + "...");

  // Test du mot de passe
  if (user.password) {
    const isValid = await compare(password, user.password);
    console.log("\n🔐 Test mot de passe 'Admin@2024!':", isValid ? "✅ VALIDE" : "❌ INVALIDE");
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
