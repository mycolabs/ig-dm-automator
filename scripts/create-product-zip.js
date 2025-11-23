const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const productDir = path.join(__dirname, '../public/product');
const zipPath = path.join(__dirname, '../public/product.zip');

// Check if product directory exists
if (!fs.existsSync(productDir)) {
  console.error('Error: Product directory not found at:', productDir);
  process.exit(1);
}

console.log('📦 Creating product.zip from:', productDir);

// Create ZIP file
const output = fs.createWriteStream(zipPath);
const archive = archiver('zip', {
  zlib: { level: 9 } // Maximum compression
});

output.on('close', () => {
  console.log(`✅ ZIP created successfully!`);
  console.log(`   File: ${zipPath}`);
  console.log(`   Size: ${(archive.pointer() / 1024).toFixed(2)} KB`);
  console.log(`   Files: All files from ${productDir}`);
});

archive.on('error', (err) => {
  console.error('Error creating ZIP:', err);
  process.exit(1);
});

archive.pipe(output);

// Add all files from product directory
archive.directory(productDir, false);

archive.finalize();

