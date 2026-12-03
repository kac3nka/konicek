/**
 * PostToolUse hook: formats the file Claude just edited or wrote with Prettier.
 * Reads the hook JSON from stdin; files Prettier ignores or doesn't know are skipped.
 */
import { readFile, writeFile } from "node:fs/promises";
import * as prettier from "prettier";

const input = JSON.parse(await new Response(process.stdin).text());
const file = input.tool_input?.file_path;

const info = await prettier.getFileInfo(file, { ignorePath: ".prettierignore" });
if (!info.ignored && info.inferredParser) {
  const source = await readFile(file, "utf8");
  const options = await prettier.resolveConfig(file);
  const formatted = await prettier.format(source, { ...options, filepath: file });
  if (formatted !== source) await writeFile(file, formatted);
}
