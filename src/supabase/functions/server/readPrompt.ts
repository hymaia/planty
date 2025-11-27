/**
 * readPromptFile
 *
 * Reads the content of `prompt.txt`. Works in both Deno and Node (ESM).
 * @param relativePath - path to the prompt file relative to this module (default: './prompt.txt')
 * @returns the file contents as a string
 */
export async function readPromptFile(relativePath = "./prompt.txt"): Promise<string> {
  // Deno environment
  if (typeof (globalThis as any).Deno !== "undefined" && typeof (globalThis as any).Deno.readTextFile === "function") {
    const url = new URL(relativePath, import.meta.url);
    return await (globalThis as any).Deno.readTextFile(url);
  }

  // Node (ESM) environment
  const fs = await import("fs");
  const path = await import("path");
  const { fileURLToPath } = await import("url");
  const base = fileURLToPath(import.meta.url);
  const dir = path.dirname(base);
  const fullPath = path.resolve(dir, relativePath);
  return await fs.promises.readFile(fullPath, { encoding: "utf8" });
}

export default readPromptFile;
