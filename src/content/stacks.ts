/**
 * The stacks an app starts from — the same ones, with the same ids, as Zelyq's "New app" dialog
 * (the server's templates). Names are product names and stay as they are; `line` is translated.
 */
export const stacks = [
  { id: "vite-react", name: "React + Vite", icons: ["react", "vite"], line: "React 19, TypeScript, Vite and Tailwind CSS v4." },
  { id: "nextjs", name: "Next.js", icons: ["nextjs"], line: "Next.js 16 with the App Router, React 19 and Tailwind CSS v4." },
  {
    id: "expo-react-native",
    name: "Expo",
    icons: ["expo"],
    line: "React Native with Expo Router and NativeWind, previewed in your browser.",
  },
  {
    id: "react-fastapi",
    name: "React + FastAPI",
    icons: ["react", "fastapi"],
    line: "React and TypeScript with a FastAPI backend and its own database.",
  },
  { id: "nestjs", name: "NestJS", icons: ["nestjs"], line: "A NestJS API on PostgreSQL, with migrations, background jobs and tests." },
] as const;

export type StackId = (typeof stacks)[number]["id"];
export const isStackId = (s: string | null | undefined): s is StackId => stacks.some((x) => x.id === s);
export const defaultStack: StackId = "vite-react";

/** What the empty composer types out, one after another: real starts for developers. */
export const startExamples = [
  "A REST API for orders, with Postgres and token auth",
  "An admin dashboard with roles, an audit log and dark mode",
  "A SaaS starter with Stripe billing and team invites",
  "A mobile app that works offline and syncs later",
  "A FastAPI service with background jobs and a React front end",
  "A status page that checks my services every minute",
] as const;
