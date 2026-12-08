import {
  Bot,
  Building2,
  Code2,
  Layers,
  PanelsTopLeft,
  PencilRuler,
  Plug,
  Rocket,
  Search,
  Send,
} from "lucide-react";
import type { ProcessStep, Service } from "@/types/portfolio";

export const workProcess: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "Clarify the user problem, business rules, and acceptance criteria with product and design before writing code.",
    icon: Search,
  },
  {
    title: "Design",
    description:
      "Shape typed API contracts, component structure, and state so the feature stays easy to extend and review.",
    icon: PencilRuler,
  },
  {
    title: "Build",
    description:
      "Deliver in focused pull requests with reusable components, reliable API integration, and responsive, accessible UI.",
    icon: Code2,
  },
  {
    title: "Ship & support",
    description:
      "Release through CI/CD, verify in deployed environments, and trace issues across UI, APIs, and configuration.",
    icon: Send,
  },
];

export const services: Service[] = [
  {
    title: "Frontend Engineering",
    description:
      "Responsive, accessible, and maintainable interfaces built from reusable, typed components.",
    icon: PanelsTopLeft,
  },
  {
    title: "React & Next.js Applications",
    description:
      "Production React and Next.js apps with clean architecture, predictable state, and strong performance.",
    icon: Rocket,
  },
  {
    title: "Full-Stack Development",
    description:
      "End-to-end features with Node.js and Express.js services connected to modern front ends.",
    icon: Layers,
  },
  {
    title: "API Integration",
    description:
      "REST, streaming (SSE), and authentication flows such as OAuth2 PKCE and SSO, integrated reliably.",
    icon: Plug,
  },
  {
    title: "Enterprise Application Development",
    description:
      "Portals, dashboards, and reporting tools built for complex business rules and multiple markets.",
    icon: Building2,
  },
  {
    title: "AI-Powered Application Integration",
    description:
      "Conversational and AI-assisted experiences using LLM APIs such as OpenAI and LangChain, with streamed responses and explorable results.",
    icon: Bot,
  },
];
