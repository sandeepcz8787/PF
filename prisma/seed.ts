import { prisma, serializeTags } from "../lib/prisma";

export async function seedDatabase() {
  console.log("🌱 Seeding database...");

  // Hero Section
  await prisma.heroSection.upsert({
    where: { id: "hero-main" },
    update: {
      name: "Tammy",
      title: "Gen AI @ Figma",
      tagline: "I could eat my weight in Korean short ribs",
      description:
        "I am your resident jack-of-all-trades: product designer, front-end engineer, illustrator and design systems fanatic. I like building cool things and solving hard problems.",
      githubUrl: "https://github.com/taamannae",
      linkedinUrl: "https://linkedin.com/in/tammy",
    },
    create: {
      id: "hero-main",
      name: "Tammy",
      title: "Gen AI @ Figma",
      tagline: "I could eat my weight in Korean short ribs",
      description:
        "I am your resident jack-of-all-trades: product designer, front-end engineer, illustrator and design systems fanatic. I like building cool things and solving hard problems.",
      githubUrl: "https://github.com/taamannae",
      linkedinUrl: "https://linkedin.com/in/tammy",
    },
  });

  // Skills
  const skillsData = [
    { name: "Figma", category: "Design", level: 95, order: 1, icon: "figma" },
    { name: "UI/UX Design", category: "Design", level: 92, order: 2, icon: "palette" },
    { name: "Prototyping", category: "Design", level: 88, order: 3, icon: "layers" },
    { name: "Design Systems", category: "Design", level: 85, order: 4, icon: "grid" },
    { name: "React", category: "Development", level: 90, order: 5, icon: "code" },
    { name: "Next.js", category: "Development", level: 88, order: 6, icon: "zap" },
    { name: "TypeScript", category: "Development", level: 85, order: 7, icon: "file-code" },
    { name: "Tailwind CSS", category: "Development", level: 92, order: 8, icon: "brush" },
    { name: "Framer Motion", category: "Development", level: 80, order: 9, icon: "sparkles" },
    { name: "Node.js", category: "Development", level: 75, order: 10, icon: "server" },
    { name: "User Research", category: "Strategy", level: 82, order: 11, icon: "users" },
    { name: "Wireframing", category: "Strategy", level: 90, order: 12, icon: "pen-tool" },
  ];

  for (const skill of skillsData) {
    await prisma.skill.create({ data: skill }).catch(() => {});
  }

  // Projects
  const projects = [
    {
      title: "Figma prompt to edit",
      slug: "figma-prompt-to-edit",
      description:
        "Founding member of the AI powered prompt to edit tool. Defined and designed product vision, prompt engineered and collaborated with researchers to improve model quality, jammed on road maps and shipped code.",
      content: `<h2>Overview</h2><p>Founding member of the AI powered prompt to edit tool. Defined and designed product vision, prompt engineered and collaborated with researchers to improve model quality, jammed on road maps and shipped code.</p>`,
      coverImage: "/images/prompt-to-edit.svg",
      tags: ["Figma", "2025"],
      liveUrl: "https://figma.com",
      featured: true,
      order: 1,
      published: true,
    },
    {
      title: "Figma Make Supabase",
      slug: "figma-make-supabase",
      description:
        "Designed the Figma Make × Supabase integration, shaping end-to-end UX and partnering with UX writing for technical copy and engineers to sort edge cases, error states and bugs.",
      content: `<h2>Overview</h2><p>Designed the Figma Make × Supabase integration, shaping end-to-end UX and partnering with UX writing for technical copy and engineers to sort edge cases, error states and bugs.</p>`,
      coverImage: "/images/make-supabase.svg",
      tags: ["Figma", "2025", "Shipped"],
      liveUrl: "https://figma.com",
      featured: true,
      order: 2,
      published: true,
    },
    {
      title: "Figma Make edit tool",
      slug: "figma-make-edit-tool",
      description:
        "Designed and shipped V1 of the editing tool in Figma Make for one off style edits. Shipped visual polish code fixes to support engineers.",
      content: `<h2>Overview</h2><p>Designed and shipped V1 of the editing tool in Figma Make for one off style edits. Shipped visual polish code fixes to support engineers.</p>`,
      coverImage: "/images/make-edit-tool.svg",
      tags: ["Figma", "2025", "Shipped"],
      liveUrl: "https://figma.com",
      featured: true,
      order: 3,
      published: true,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: serializeTags(project) as any,
    });
  }

  // Blog Posts
  const posts = [
    {
      title: "Design Systems at Scale: Lessons from Building for 100K Users",
      slug: "design-systems-at-scale",
      excerpt:
        "What I learned from building and maintaining a design system used by dozens of teams and hundreds of components.",
      content: `<h2>The Foundation Matters</h2><p>When I started building design systems, I thought the hardest part would be the visual design decisions. I was wrong. The hardest part is naming things and building consensus around conventions that will outlast individual contributors.</p><p>After working on design systems that scaled to serve tens of thousands of users across multiple products, here are the most important lessons I carry with me.</p><h2>Tokens First, Components Second</h2><p>Design tokens are the DNA of your system. Before you build a single component, invest serious time in defining your color, spacing, typography, and motion tokens. These decisions will cascade through everything else.</p>`,
      coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      tags: ["Design Systems", "UX", "Process"],
      published: true,
    },
    {
      title: "The Art of Micro-Interactions: When Animation Adds Value",
      slug: "art-of-micro-interactions",
      excerpt:
        "A deep dive into purposeful animation — when it enhances UX and when it gets in the way.",
      content: `<h2>Animation Should Earn Its Place</h2><p>Every animation in a UI should justify its existence. Motion for the sake of motion is noise. Motion that communicates state, guides attention, or provides feedback is a conversation between the interface and the user.</p><p>The best micro-interactions are the ones users never consciously notice — they just feel right. This is the paradox of good motion design: the better you do it, the more invisible it becomes.</p>`,
      coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
      tags: ["Animation", "UX", "Framer Motion"],
      published: true,
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: serializeTags(post) as any,
    });
  }

  console.log("✅ Seeding complete!");
}

seedDatabase()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

