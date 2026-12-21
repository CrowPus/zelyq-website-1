import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import bash from "shiki/langs/bash.mjs";
import ini from "shiki/langs/ini.mjs";
import javascript from "shiki/langs/javascript.mjs";
import json from "shiki/langs/json.mjs";
import nginx from "shiki/langs/nginx.mjs";
import powershell from "shiki/langs/powershell.mjs";
import python from "shiki/langs/python.mjs";
import typescript from "shiki/langs/typescript.mjs";
import yaml from "shiki/langs/yaml.mjs";
import theme from "shiki/themes/github-dark-default.mjs";

const alias: Record<string, string> = { sh: "bash", env: "bash", js: "javascript", ts: "typescript" };
const known = new Set(["bash", "ini", "javascript", "json", "nginx", "powershell", "python", "typescript", "yaml"]);
let ready: Promise<HighlighterCore> | undefined;

export type CodeLine = { text: string; color?: string }[];

/** Code split into coloured pieces, worked out while the site is built: nothing runs in the browser. */
export async function highlight(code: string, lang: string): Promise<CodeLine[]> {
  const name = alias[lang] ?? lang;
  if (!known.has(name)) return code.split("\n").map((l) => [{ text: l }]);
  ready ??= createHighlighterCore({
    themes: [theme],
    langs: [bash, ini, javascript, json, nginx, powershell, python, typescript, yaml],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  const { tokens } = (await ready).codeToTokens(code, { lang: name, theme: "github-dark-default" });
  return tokens.map((line) => line.map((t) => ({ text: t.content, color: t.color })));
}
