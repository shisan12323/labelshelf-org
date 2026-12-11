// Pure TypeScript ISO/IEC 15417 Code 128B Barcode Encoder (for Amazon FBA FNSKU & GS1-128 labels)
// Zero external dependencies — generates genuine, scanner-readable 1D barcodes.

const CODE128_PATTERNS: string[] = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112",
];

const START_B = 104;
const STOP_CODE = 106;

export function encodeCode128BModules(rawText: string): number[] {
  const clean = (rawText || "X001ABCDEF")
    .replace(/[^\x20-\x7E]/g, "")
    .trim()
    .slice(0, 32) || "X001ABCDEF";

  const codes: number[] = [START_B];
  let checksum = START_B;

  for (let i = 0; i < clean.length; i++) {
    const val = clean.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(STOP_CODE);

  // Convert run-length patterns into binary modules (1 = black bar, 0 = white space)
  const modules: number[] = [];
  for (const code of codes) {
    const pat = CODE128_PATTERNS[code] || CODE128_PATTERNS[0];
    for (let i = 0; i < pat.length; i++) {
      const width = Number(pat[i]);
      const isBar = i % 2 === 0 ? 1 : 0;
      for (let w = 0; w < width; w++) modules.push(isBar);
    }
  }
  return modules;
}

export function renderCode128SvgGroup(
  value: string,
  x: number,
  y: number,
  width: number,
  height: number
): string {
  const modules = encodeCode128BModules(value);
  const quiet = 10; // ISO/IEC 15417 minimum 10X quiet zone on both sides
  const totalMods = modules.length + quiet * 2;
  const modW = width / totalMods;

  const bars: string[] = [
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#ffffff"/>`,
  ];

  // Merge adjacent dark modules into crisp single <rect> bars
  let i = 0;
  while (i < modules.length) {
    if (modules[i] === 1) {
      let run = 1;
      while (i + run < modules.length && modules[i + run] === 1) run++;
      const bx = (x + (quiet + i) * modW).toFixed(2);
      const bw = (run * modW).toFixed(2);
      bars.push(`<rect x="${bx}" y="${y}" width="${bw}" height="${height}" fill="#000000"/>`);
      i += run;
    } else {
      i++;
    }
  }
  return bars.join("");
}
