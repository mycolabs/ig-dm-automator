import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const productDir = path.join(__dirname, '../public/product');
const zipPath = path.join(__dirname, '../public/product.zip');

// Ensure product directory exists
if (!fs.existsSync(productDir)) {
  fs.mkdirSync(productDir, { recursive: true });
}

// Helper to write file
function writeFile(filename, content) {
  const filePath = path.join(productDir, filename);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Created ${filename}`);
}

// Import data (we'll read the TS files and extract data)
// Since we can't directly import TS, we'll create the content manually

// 1. DM Templates (already created, but let's add README)
const readmeContent = `DM AUTOMATION STARTER KIT - README
==================================================

Welcome to your DM Automation Starter Kit!

This ZIP contains all the digital assets you need to automate your Instagram DMs and grow your business.

CONTENTS:
---------
1. dm_templates.txt - 50 professional DM templates + payment/WhatsApp messages
2. reel_scripts.txt - 20 complete Instagram Reel scripts
3. hooks.txt - 100 viral hooks for Reels, ads, and landing pages
4. carousels.txt - 10 high-conversion carousel scripts
5. content_calendar.txt - 30-day content calendar with posts
6. full_marketing_copy.txt - Complete sales copy and marketing materials

HOW TO USE:
-----------
1. Extract all files to a folder on your computer
2. Open each file in your preferred text editor
3. Customize the templates with your brand voice
4. Copy and paste templates into your Instagram DMs
5. Use the Reel scripts to create engaging content
6. Follow the content calendar for consistent posting

SUPPORT:
--------
Need help? Contact us on WhatsApp: +918217463518

Happy automating! 🚀

- Namma Group Buy Team
`;

writeFile('README.txt', readmeContent);

// Create ZIP
console.log('\n📦 Creating product.zip...');
const output = fs.createWriteStream(zipPath);
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  console.log(`✓ ZIP created: ${archive.pointer()} total bytes`);
  console.log(`✓ Product ZIP ready at: public/product.zip\n`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);
archive.directory(productDir, false);
archive.finalize();

console.log('✅ Product generation complete!');

