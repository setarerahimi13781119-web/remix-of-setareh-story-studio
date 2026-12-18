
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { inflateRawSync } from "node:zlib";

const outputDir = path.resolve("public/the-jewel-edit");
const archiveUrl = process.env.JEWEL_EDIT_ARCHIVE_URL;

async function existingGalleryIsComplete() {
  try {
    const files = await readdir(outputDir);
    return files.filter((name) => (name.startsWith("slide-") && name.slice(8).toLowerCase() === ".webp" && /^[0-9]{2}$/.test(name.slice(6, 8)))).length === 12;
  } catch {
    return false;
  }
}

if (!archiveUrl) {
  if (!(await existingGalleryIsComplete())) {
    console.warn("THE JEWEL EDIT archive URL is not set; gallery assets were not refreshed.");
  }
} else {
  const response = await fetch(archiveUrl, { redirect: "follow" });
  if (!response.ok) {
    throw new Error("Could not retrieve THE JEWEL EDIT archive (HTTP " + response.status + ").");
  }
  const zip = Buffer.from(await response.arrayBuffer());

  let eocd = -1;
  for (let offset = zip.length - 22; offset >= Math.max(0, zip.length - 65557); offset--) {
    if (zip.readUInt32LE(offset) === 0x06054b50) {
      eocd = offset;
      break;
    }
  }
  if (eocd < 0) throw new Error("THE JEWEL EDIT archive is not a valid ZIP file.");

  const totalEntries = zip.readUInt16LE(eocd + 10);
  let cursor = zip.readUInt32LE(eocd + 16);
  const extracted = [];

  for (let entry = 0; entry < totalEntries; entry++) {
    if (zip.readUInt32LE(cursor) !== 0x02014b50) {
      throw new Error("Invalid ZIP central-directory entry.");
    }
    const method = zip.readUInt16LE(cursor + 10);
    const compressedSize = zip.readUInt32LE(cursor + 20);
    const nameLength = zip.readUInt16LE(cursor + 28);
    const extraLength = zip.readUInt16LE(cursor + 30);
    const commentLength = zip.readUInt16LE(cursor + 32);
    const localHeaderOffset = zip.readUInt32LE(cursor + 42);
    const name = zip.toString("utf8", cursor + 46, cursor + 46 + nameLength);
    cursor += 46 + nameLength + extraLength + commentLength;

    const basename = path.posix.basename(name);
    if (!(basename.startsWith("slide-") && basename.slice(8).toLowerCase() === ".webp" && /^[0-9]{2}$/.test(basename.slice(6, 8)))) continue;

    if (zip.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      throw new Error("Invalid ZIP local header for " + basename + ".");
    }
    const localNameLength = zip.readUInt16LE(localHeaderOffset + 26);
    const localExtraLength = zip.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + localNameLength + localExtraLength;
    const compressed = zip.subarray(dataStart, dataStart + compressedSize);
    const image = method === 0 ? compressed : method === 8 ? inflateRawSync(compressed) : null;
    if (!image) throw new Error("Unsupported ZIP compression method for " + basename + ".");
    extracted.push({ name: basename, image });
  }

  const unique = new Map(extracted.map((item) => [item.name, item.image]));
  if (unique.size !== 12) {
    throw new Error("Expected 12 WebP slides, found " + unique.size + ".");
  }

  await mkdir(outputDir, { recursive: true });
  for (const [name, image] of unique) {
    await writeFile(path.join(outputDir, name), image);
  }
  console.log("THE JEWEL EDIT: extracted and verified all 12 WebP slides.");
}
