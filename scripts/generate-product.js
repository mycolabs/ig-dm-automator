const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Import data files
const { paymentSuccessMessage } = require('../data/paymentSuccessMessage.ts');
const { whatsappDeliveryMessage } = require('../data/whatsappDeliveryMessage.ts');
const { longSalesCopy, shortAdCopy, googleAdsHeadlines, googleAdsDescriptions, headlineVariations, subheadlineVariations, ctaVariations, productDescriptionLong } = require('../data/marketingCopy.ts');
const { reelScripts } = require('../data/reelScripts.ts');
const { viralHooks } = require('../data/hooks.ts');
const { carousels } = require('../data/carousels.ts');
const { contentCalendar } = require('../data/contentCalendar.ts');
const { templates } = require('../data/templates.ts');

const productDir = path.join(__dirname, '../public/product');
const zipPath = path.join(__dirname, '../public/product.zip');

// Create product directory if it doesn't exist
if (!fs.existsSync(productDir)) {
  fs.mkdirSync(productDir, { recursive: true });
}

// Helper function to write file
function writeFile(filename, content) {
  const filePath = path.join(productDir, filename);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✓ Created ${filename}`);
}

// 1. Generate dm_templates.txt
let dmTemplatesContent = `DM AUTOMATION STARTER KIT - TEMPLATES & MESSAGES
==================================================

PAYMENT SUCCESS MESSAGE
${paymentSuccessMessage.title}
${paymentSuccessMessage.message}
${paymentSuccessMessage.description}

${paymentSuccessMessage.nextSteps.map(step => `- ${step}`).join('\n')}

Support: ${paymentSuccessMessage.support.whatsapp}
${paymentSuccessMessage.support.text}

${paymentSuccessMessage.trustNote}

==================================================

WHATSAPP DELIVERY MESSAGE
${whatsappDeliveryMessage}

==================================================

50 DM TEMPLATES BY CATEGORY
`;

const templatesByCategory = {};
templates.forEach(t => {
  if (!templatesByCategory[t.category]) {
    templatesByCategory[t.category] = [];
  }
  templatesByCategory[t.category].push(t);
});

Object.keys(templatesByCategory).forEach(category => {
  dmTemplatesContent += `\n\n${category.toUpperCase()}:\n`;
  templatesByCategory[category].forEach((t, idx) => {
    dmTemplatesContent += `\n${idx + 1}. ${t.text}\n`;
  });
});

writeFile('dm_templates.txt', dmTemplatesContent);

// 2. Generate reel_scripts.txt
let reelScriptsContent = `INSTAGRAM REEL SCRIPTS - 20 COMPLETE SCRIPTS
==================================================

`;
reelScripts.forEach((script, idx) => {
  reelScriptsContent += `\n\nREEL #${idx + 1}: ${script.topic}
${'='.repeat(50)}
HOOK (First 2 seconds):
${script.hook}

BODY:
${script.body}

CTA:
${script.cta}
`;
});
writeFile('reel_scripts.txt', reelScriptsContent);

// 3. Generate hooks.txt
let hooksContent = `VIRAL HOOKS PACK - 100 HOOKS FOR REELS, ADS & LANDING PAGES
==================================================

`;
viralHooks.forEach((hook, idx) => {
  hooksContent += `${idx + 1}. ${hook}\n`;
});
writeFile('hooks.txt', hooksContent);

// 4. Generate carousels.txt
let carouselsContent = `CAROUSEL SCRIPTS - 10 HIGH-CONVERSION CAROUSELS
==================================================

`;
carousels.forEach((carousel, idx) => {
  carouselsContent += `\n\nCAROUSEL #${idx + 1}: ${carousel.topic}
${'='.repeat(50)}\n`;
  carousel.slides.forEach(slide => {
    carouselsContent += `\nSLIDE ${slide.slideNumber}: ${slide.title}\n${slide.content}\n`;
  });
  carouselsContent += `\nCTA: ${carousel.cta}\n`;
});
writeFile('carousels.txt', carouselsContent);

// 5. Generate content_calendar.txt
let calendarContent = `30-DAY CONTENT CALENDAR - COMPLETE POSTING SCHEDULE
==================================================

`;
contentCalendar.forEach(post => {
  calendarContent += `\n\nDAY ${post.day}: ${post.topic}
${'='.repeat(50)}
Type: ${post.type.toUpperCase()}
Topic: ${post.topic}

Caption:
${post.caption}

CTA: ${post.cta}

Hashtags: ${post.hashtags.join(' ')}
`;
});
writeFile('content_calendar.txt', calendarContent);

// 6. Generate full_marketing_copy.txt
let marketingContent = `FULL MARKETING COPY - COMPLETE SALES MATERIALS
==================================================

LONG SALES COPY (Web)
${'='.repeat(50)}
Headline: ${longSalesCopy.headline}
Subheadline: ${longSalesCopy.subheadline}

PROBLEM:
${longSalesCopy.problem}

AGITATION:
${longSalesCopy.agitation}

SOLUTION:
${longSalesCopy.solution}

WHO THIS IS FOR:
${longSalesCopy.whoIsThisFor}

WHY ₹499 IS WORTH IT:
${longSalesCopy.whyWorthIt}

GUARANTEE:
${longSalesCopy.guarantee}

CTA:
${longSalesCopy.cta}

==================================================

SHORT AD COPY (Instagram) - 10 Variations
${'='.repeat(50)}
`;
shortAdCopy.forEach((copy, idx) => {
  marketingContent += `${idx + 1}. ${copy}\n\n`;
});

marketingContent += `\n\nGOOGLE ADS HEADLINES - 10 Variations
${'='.repeat(50)}\n`;
googleAdsHeadlines.forEach((headline, idx) => {
  marketingContent += `${idx + 1}. ${headline}\n`;
});

marketingContent += `\n\nGOOGLE ADS DESCRIPTIONS - 10 Variations
${'='.repeat(50)}\n`;
googleAdsDescriptions.forEach((desc, idx) => {
  marketingContent += `${idx + 1}. ${desc}\n\n`;
});

marketingContent += `\n\nHEADLINE VARIATIONS - 20 Options
${'='.repeat(50)}\n`;
headlineVariations.forEach((headline, idx) => {
  marketingContent += `${idx + 1}. ${headline}\n`;
});

marketingContent += `\n\nSUBHEADLINE VARIATIONS - 20 Options
${'='.repeat(50)}\n`;
subheadlineVariations.forEach((subheadline, idx) => {
  marketingContent += `${idx + 1}. ${subheadline}\n`;
});

marketingContent += `\n\nCTA VARIATIONS - 20 Options
${'='.repeat(50)}\n`;
ctaVariations.forEach((cta, idx) => {
  marketingContent += `${idx + 1}. ${cta}\n`;
});

marketingContent += `\n\nPRODUCT DESCRIPTION (Long)
${'='.repeat(50)}
${productDescriptionLong}
`;

writeFile('full_marketing_copy.txt', marketingContent);

// 7. Create README.txt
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

// 8. Create ZIP file
console.log('\n📦 Creating product.zip...');
const output = fs.createWriteStream(zipPath);
const archive = archiver('zip', {
  zlib: { level: 9 } // Maximum compression
});

output.on('close', () => {
  console.log(`✓ ZIP created: ${archive.pointer()} total bytes`);
  console.log(`✓ Product ZIP ready at: public/product.zip`);
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);
archive.directory(productDir, false);
archive.finalize();

console.log('\n✅ Product generation complete!');

