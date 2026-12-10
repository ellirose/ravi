export type SkillSet = { label?: "ios" | "android" | "cross"; tools: string[] };
export type SkillGroup = { key: string; sets: SkillSet[] };

/** Tool names stay in English in every language; group names live in the dictionaries. */
export const skillGroups: SkillGroup[] = [
  { key: "web", sets: [{ tools: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Responsive Design", "Web Security", "Performance Optimization"] }] },
  { key: "frontend", sets: [{ tools: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS", "UX/UI Integration", "Jest (Testing)"] }] },
  {
    key: "backend",
    sets: [{ tools: ["Node.js", "Express.js", "NestJS", "PHP", "Laravel", "Python", "Django", "FastAPI", "REST", "GraphQL", "SOAP", "Authentication (JWT/OAuth)"] }],
  },
  {
    key: "data",
    sets: [{ tools: ["MySQL", "MongoDB", "PostgreSQL", "Redis", "Firebase", "Supabase", "AWS", "Vercel", "Netlify", "Docker", "CI/CD", "Serverless", "Caching"] }],
  },
  {
    key: "ai",
    sets: [
      {
        tools: [
          "TensorFlow", "PyTorch", "OpenAI API", "ChatGPT", "LangChain", "LlamaIndex", "Hugging Face", "RAG", "Vector Databases",
          "Multi-Agent Systems", "Prompt Engineering", "Context Memory", "n8n", "Zapier", "Make", "Automation",
        ],
      },
    ],
  },
  { key: "bots", sets: [{ tools: ["Dialogflow", "Rasa", "Botpress", "Stripe", "Webhooks", "API Integration", "ERP", "CRM"] }] },
  { key: "tools", sets: [{ tools: ["Git", "GitHub", "DevOps", "Agile", "Cloud Hosting", "Performance Monitoring"] }] },
  {
    key: "mobile",
    sets: [
      { label: "ios", tools: ["Swift", "SwiftUI", "UIKit", "Xcode"] },
      { label: "android", tools: ["Kotlin", "Java", "Android SDK", "Android Studio"] },
      { label: "cross", tools: ["React Native", "Flutter (Dart)", "Expo"] },
    ],
  },
  {
    key: "design",
    sets: [
      {
        tools: [
          "Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Visual Identity", "Art Direction",
          "Typography", "UI/UX Design", "Print & Digital", "Presentation Design",
        ],
      },
    ],
  },
  {
    key: "video",
    sets: [
      {
        tools: [
          "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Adobe Audition", "Storyboarding", "Commercial Editing",
          "Motion Graphics", "Colour Grading", "Sound Finishing", "Vertical Video", "AI Video Direction",
        ],
      },
    ],
  },
];

export const skillCount = skillGroups.reduce((n, g) => n + g.sets.reduce((m, s) => m + s.tools.length, 0), 0);

/** A lighter subset for the 3D sphere — the full lists are in the cards. */
export const sphereGroups = skillGroups.map((g) => ({
  name: g.key,
  tools: g.sets.flatMap((s) => s.tools).slice(0, g.key === "mobile" ? 5 : 4),
}));
