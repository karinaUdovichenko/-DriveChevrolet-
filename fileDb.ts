import { promises as fs } from "fs";
import path from "path";

const baseDir = path.join(process.cwd(), "data");

async function ensureDir() {
  try {
    await fs.mkdir(baseDir, { recursive: true });
  } catch {}
}

export async function readJson<T = unknown>(name: string, fallback: T): Promise<T> {
  await ensureDir();
  const file = path.join(baseDir, `${name}.json`);
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    await fs.writeFile(file, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

export async function writeJson<T = unknown>(name: string, data: T): Promise<void> {
  await ensureDir();
  const file = path.join(baseDir, `${name}.json`);
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
}


