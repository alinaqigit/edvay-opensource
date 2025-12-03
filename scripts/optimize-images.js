import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

const ILLUSTRATIONS_DIR = path.resolve(process.cwd(), 'src', 'assets', 'Illustrations');
const OUTPUT_QUALITY_WEBP = 80; // perceptually good
const OUTPUT_QUALITY_AVIF = 50; // avif is smaller at similar quality
const MAX_WIDTH = 1200; // downscale large images to this width

async function listFiles() {
  const entries = await fs.readdir(ILLUSTRATIONS_DIR, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile())
    .map((e) => path.join(ILLUSTRATIONS_DIR, e.name));
}

function basenameNoExt(file) {
  return path.basename(file, path.extname(file));
}

async function processFile(file) {
  try {
    const base = basenameNoExt(file);
  const outDir = path.join(ILLUSTRATIONS_DIR, 'optimized');
  await fs.mkdir(outDir, { recursive: true });
  const outWebp = path.join(outDir, `${base}.webp`);
  const outAvif = path.join(outDir, `${base}.avif`);

    const image = sharp(file, { failOnError: false });
    const metadata = await image.metadata();

    const resizeOptions = {};
    if (metadata.width && metadata.width > MAX_WIDTH) resizeOptions.width = MAX_WIDTH;

    // To avoid using the same file as input and output (which sharp rejects),
    // we write to a temporary file and then rename it into place.
    const tempWebp = outWebp + '.tmp';
    await image
      .resize(resizeOptions)
      .webp({ quality: OUTPUT_QUALITY_WEBP })
      .toFile(tempWebp);

    // Move tempWebp to outWebp (overwrite if exists)
    await fs.rename(tempWebp, outWebp).catch(async (err) => {
      // in some rare cases rename may fail on Windows if file locked; fallback to copy
      if (err.code === 'EXDEV' || err.code === 'EPERM') {
        await fs.copyFile(tempWebp, outWebp);
        await fs.unlink(tempWebp);
      } else throw err;
    });

    // write avif (use fresh pipeline)
    const tempAvif = outAvif + '.tmp';
    const image2 = sharp(file, { failOnError: false });
    await image2
      .resize(resizeOptions)
      .avif({ quality: OUTPUT_QUALITY_AVIF })
      .toFile(tempAvif);
    await fs.rename(tempAvif, outAvif).catch(async (err) => {
      if (err.code === 'EXDEV' || err.code === 'EPERM') {
        await fs.copyFile(tempAvif, outAvif);
        await fs.unlink(tempAvif);
      } else throw err;
    });

    console.log(`Processed: ${path.basename(file)} -> ${path.basename(outWebp)}, ${path.basename(outAvif)}`);
  } catch (err) {
    console.error('Error processing', file, err.message || err);
  }
}

async function main() {
  try {
    const files = await listFiles();
    const allowedExt = ['.png', '.jpg', '.jpeg', '.webp'];
    const toProcess = files.filter((f) => allowedExt.includes(path.extname(f).toLowerCase()));
    if (toProcess.length === 0) {
      console.log('No images found to process in', ILLUSTRATIONS_DIR);
      return;
    }
    for (const f of toProcess) {
      await processFile(f);
    }
    console.log('Done processing images.');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
