export type ZipEntry = { name: string; size: number };

/**
 * Liste le contenu d'une archive ZIP cote navigateur.
 *
 * Lecture du repertoire central uniquement : aucun decompression, aucune
 * dependance. Sert a montrer a l'utilisateur ce que contient l'archive
 * (pages separees ou images converties) avant de la telecharger.
 */
export async function readZipEntries(blob: Blob): Promise<ZipEntry[]> {
  try {
    const buffer = await blob.arrayBuffer();
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);

    // End Of Central Directory : signature 0x06054b50, scanne depuis la fin.
    let eocd = -1;
    const minOffset = Math.max(0, bytes.length - 22 - 0xffff);
    for (let i = bytes.length - 22; i >= minOffset; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) return [];

    const totalEntries = view.getUint16(eocd + 10, true);
    const directoryOffset = view.getUint32(eocd + 16, true);
    if (directoryOffset === 0xffffffff) return [];

    const decoder = new TextDecoder('utf-8');
    const entries: ZipEntry[] = [];
    let offset = directoryOffset;

    for (let i = 0; i < totalEntries && offset + 46 <= bytes.length; i++) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const uncompressedSize = view.getUint32(offset + 24, true);
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const nameBytes = bytes.subarray(offset + 46, offset + 46 + nameLength);
      entries.push({ name: decoder.decode(nameBytes), size: uncompressedSize });
      offset += 46 + nameLength + extraLength + commentLength;
    }

    return entries;
  } catch {
    return [];
  }
}
