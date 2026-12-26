import { readFile } from "node:fs/promises";
import { authorized } from "../../../lib/session";
import { memoryPath } from "../../../lib/memory";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  const headers = {"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
  if (!await authorized()) return new Response(null,{status:401,headers});
  try {
    const photo=await readFile(memoryPath);
    return new Response(new Uint8Array(photo),{headers:{...headers,"Content-Type":"image/jpeg"}});
  } catch {
    return new Response(null,{status:404,headers});
  }
}
