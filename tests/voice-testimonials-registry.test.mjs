import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const registry = JSON.parse(await readFile(path.join(root, "public/r/voice-testimonials.json"), "utf8"));
const source = registry.files.find((file) => file.target === "components/ui/voice-testimonials.tsx");
// Windows checkouts may convert the source to CRLF; the published payload is always LF.
const lf = (text) => text.replace(/\r\n/g, "\n");
// TypeScript asks for files with forward slashes on every platform.
const slash = (name) => name.replace(/\\/g, "/");

test("voice testimonials registry publishes current source and discovery metadata", async () => {
  assert.equal(lf(source.content), lf(await readFile(path.join(root, "src/components/ui/voice-testimonials.tsx"), "utf8")));
  assert.equal(registry.type, "registry:ui");
  const aggregate = JSON.parse(await readFile(path.join(root, "public/r/registry.json"), "utf8"));
  const entry = aggregate.find((item) => item.name === "voice-testimonials");
  assert.ok(entry, "Voice Testimonials must be discoverable through the aggregate registry");
  assert.deepEqual(entry.files, ["public/r/voice-testimonials.json"]);
  assert.deepEqual(entry.dependencies, registry.dependencies);
});

test("every package the component imports is a registry dependency", () => {
  const file = ts.createSourceFile("voice-testimonials.tsx", source.content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const packages = file.statements
    .filter(ts.isImportDeclaration)
    .map((node) => node.moduleSpecifier.text)
    .filter((name) => name !== "react" && !name.startsWith("@/"));
  for (const name of packages) {
    assert.ok(registry.dependencies.includes(name), `missing ${name}`);
  }
  // cn from @/lib/utils needs both of these in the consumer project.
  for (const name of ["clsx", "tailwind-merge"]) {
    assert.ok(registry.dependencies.includes(name), `missing ${name}`);
  }
});

test("installable voice testimonials typechecks as a standalone consumer component", () => {
  const fileName = slash(path.join(root, ".registry-typecheck/components/ui/voice-testimonials.tsx"));
  const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
  assert.equal(config.error, undefined);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  assert.deepEqual(parsed.errors, []);
  // Keep the @/* alias: consumers resolve cn from @/lib/utils like any shadcn project.
  const options = { ...parsed.options, noEmit: true, incremental: false };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile: readSource, getSourceFile } = host;
  host.fileExists = (name) => slash(name) === fileName || fileExists(name);
  host.readFile = (name) => slash(name) === fileName ? source.content : readSource(name);
  host.getSourceFile = (name, languageVersion, onError, shouldCreateNewSourceFile) => slash(name) === fileName
    ? ts.createSourceFile(name, source.content, languageVersion, true)
    : getSourceFile(name, languageVersion, onError, shouldCreateNewSourceFile);
  const program = ts.createProgram([fileName], options, host);
  const errors = ts.getPreEmitDiagnostics(program).map((diagnostic) => ({
    file: diagnostic.file?.fileName,
    code: diagnostic.code,
    message: ts.flattenDiagnosticMessageText(diagnostic.messageText, " "),
  }));
  assert.deepEqual(errors, []);
});
