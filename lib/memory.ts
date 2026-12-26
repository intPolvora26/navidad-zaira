import "server-only";
import { stat } from "node:fs/promises";
import { join } from "node:path";
export const memoryPath = join(process.cwd(), "recuerdos", "nuestra-foto.jpg");
export async function hasMemoryPhoto() {
  try { return (await stat(memoryPath)).isFile(); }
  catch { return false; }
}
