// Pure TypeScript ISO/IEC 18004 QR Code encoder for EU ESPR Digital Product Passport (DPP)
// GS1 Digital Link QR labels — zero external dependencies, 100% browser-local.

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

// Version 1..8 EC Level M specs: [totalDataCw, ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw]
const VER_M: Array<[number, number, number, number, number, number]> = [
  [0, 0, 0, 0, 0, 0],
  [16, 10, 1, 16, 0, 0],
  [28, 16, 1, 28, 0, 0],
  [44, 26, 1, 44, 0, 0],
  [64, 18, 2, 32, 0, 0],
  [86, 24, 2, 43, 0, 0],
  [108, 16, 4, 27, 0, 0],
  [124, 18, 4, 31, 0, 0],
  [154, 22, 2, 38, 2, 39],
];

const ALIGN_POS: number[][] = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
];

function encodeQrMatrix(text: string): { size: number; modules: Uint8Array } {
  const bytes = new TextEncoder().encode(text.slice(0, 145));
  let version = 1;
  for (let v = 1; v < VER_M.length; v++) {
    const capacity = VER_M[v][0] - 2;
    if (bytes.length <= capacity) {
      version = v;
      break;
    }
    version = v;
  }

  const [totalDataCw, ecPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw] = VER_M[version];
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  pushBits(0, Math.min(4, totalDataCw * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = new Uint8Array(totalDataCw);
  for (let i = 0; i < bits.length / 8 && i < totalDataCw; i++) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i * 8 + j];
    dataCw[i] = v;
  }
  const padBytes = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < totalDataCw; i++, p++) {
    dataCw[i] = padBytes[p & 1];
  }

  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (let i = 0; i < g1Blocks; i++) {
    const blk = dataCw.slice(offset, offset + g1DataCw);
    offset += g1DataCw;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, ecPerBlock));
  }
  for (let i = 0; i < g2Blocks; i++) {
    const blk = dataCw.slice(offset, offset + g2DataCw);
    offset += g2DataCw;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, ecPerBlock));
  }

  const finalBytes: number[] = [];
  const maxDataLen = Math.max(g1DataCw, g2DataCw);
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) if (i < blk.length) finalBytes.push(blk[i]);
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const blk of ecBlocks) finalBytes.push(blk[i]);
  }

  const size = version * 4 + 17;
  const modules = new Uint8Array(size * size);
  const isFunc = new Uint8Array(size * size);

  const setMod = (r: number, c: number, dark: boolean, fn = false) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    modules[r * size + c] = dark ? 1 : 0;
    if (fn) isFunc[r * size + c] = 1;
  };

  const drawFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setMod(rr, cc, inOuter && (border || center), true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    setMod(6, i, i % 2 === 0, true);
    setMod(i, 6, i % 2 === 0, true);
  }

  const aligns = ALIGN_POS[version];
  for (const r of aligns) {
    for (const c of aligns) {
      if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setMod(r + dr, c + dc, dark, true);
        }
      }
    }
  }

  // Reserve format info + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunc[8 * size + i] = 1;
      isFunc[i * size + 8] = 1;
    }
  }
  for (let i = size - 8; i < size; i++) {
    isFunc[8 * size + i] = 1;
    isFunc[i * size + 8] = 1;
  }
  setMod(size - 8, 8, true, true);

  // Version info for version >= 7
  if (version >= 7) {
    let rem = version;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const vBits = (version << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setMod(a, b, bit, true);
      setMod(b, a, bit, true);
    }
  }

  // Place data bits with mask 0 ((r + c) % 2 === 0)
  let bitIdx = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (isFunc[r * size + c]) continue;
        const bytePos = bitIdx >> 3;
        const bitPos = 7 - (bitIdx & 7);
        const rawBit = bytePos < finalBytes.length ? ((finalBytes[bytePos] >> bitPos) & 1) : 0;
        const masked = rawBit ^ ((r + c) % 2 === 0 ? 1 : 0);
        modules[r * size + c] = masked;
        bitIdx++;
      }
    }
    upward = !upward;
  }

  // Format bits for EC Level M (00) + Mask 0 (000) => 5-bit data 00000 => BCH + XOR 0x5412 = 0x5412
  const fmtBits = 0x5412;
  for (let i = 0; i <= 5; i++) setMod(8, i, ((fmtBits >> (14 - i)) & 1) === 1, true);
  setMod(8, 7, ((fmtBits >> 8) & 1) === 1, true);
  setMod(8, 8, ((fmtBits >> 7) & 1) === 1, true);
  setMod(7, 8, ((fmtBits >> 6) & 1) === 1, true);
  for (let i = 9; i < 15; i++) setMod(14 - i, 8, ((fmtBits >> (14 - i)) & 1) === 1, true);
  for (let i = 0; i < 8; i++) setMod(8, size - 1 - i, ((fmtBits >> i) & 1) === 1, true);
  for (let i = 0; i < 7; i++) setMod(size - 7 + i, 8, ((fmtBits >> (14 - i)) & 1) === 1, true);

  return { size, modules };
}

export function renderDppQrGroupSvg(url: string, x: number, y: number, pixelSize: number): string {
  const { size, modules } = encodeQrMatrix(url);
  const quiet = 2;
  const totalMods = size + quiet * 2;
  const cell = pixelSize / totalMods;
  const rects: string[] = [
    `<rect x="${x}" y="${y}" width="${pixelSize}" height="${pixelSize}" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`,
  ];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (modules[r * size + c]) {
        const rx = (x + (c + quiet) * cell).toFixed(2);
        const ry = (y + (r + quiet) * cell).toFixed(2);
        const cs = (cell + 0.08).toFixed(2);
        rects.push(`<rect x="${rx}" y="${ry}" width="${cs}" height="${cs}" fill="#0f172a"/>`);
      }
    }
  }
  return rects.join("");
}
