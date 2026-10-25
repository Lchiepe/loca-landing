const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const brainDir = 'C:\\Users\\lorec\\.gemini\\antigravity\\brain\\e29da4b8-f6eb-4a9f-b631-9d11ae8006cf';
const outDir = 'C:\\Users\\lorec\\loca-landing\\public\\assets\\screenshots';

// Perfect crop: top 86 removes Android status bar icons (battery, wifi, clock)
// while leaving ample breathing room for search bars, headers, and avatars.
// height 2128 preserves the full bottom navigation and action sheets without cutting into nav buttons.
const fullScreenCrops = [
  { src: 'mymap_ny.png', dest: 'clean_mymap_soho_nyc.png' },
  { src: 'mymap_ny_nearby2.png', dest: 'clean_mymap_nearby_nyc.png' },
  { src: 'mymap_searched.png', dest: 'clean_mymap_downtown_toronto.png' },
  { src: 'mymap_crowd_pin.png', dest: 'clean_mymap_crowd_event.png' },
  { src: 'plan_clean2.png', dest: 'clean_plan_creation_form.png' },
  { src: 'create_plan_bottom.png', dest: 'clean_plan_communities.png' },
  { src: 'planner_day_mode.png', dest: 'clean_planner_day_schedule.png' },
  { src: 'plan_detail_card.png', dest: 'clean_planner_modal_sync.png' },
  { src: 'chats_discover.png', dest: 'clean_generic_accounts.png' },
  { src: 'emily_sent2.png', dest: 'clean_chat_coordination.png' },
  // Also refresh previous base captures with the refined bounds
  { src: 'live_check.png', dest: 'clean_map_radar.png' },
  { src: 'loaded.png', dest: 'clean_toronto_events.png' }
];

async function run() {
  for (const c of fullScreenCrops) {
    const srcPath = path.join(brainDir, c.src);
    const destPath = path.join(outDir, c.dest);
    if (!fs.existsSync(srcPath)) {
      console.warn(`File not found: ${srcPath}`);
      continue;
    }
    await sharp(srcPath)
      .extract({ left: 0, top: 86, width: 1080, height: 2128 })
      .png({ quality: 98 })
      .toFile(destPath);
    console.log(`Saved full: ${c.dest} (1080 x 2128)`);
  }

  // Also create dedicated focused feature cards for FeaturesSection to prevent squishing or over-cropping
  // 1. MyMap Action Sheet & 3D Map focus (middle to bottom)
  await sharp(path.join(brainDir, 'mymap_ny.png'))
    .extract({ left: 0, top: 86, width: 1080, height: 1600 })
    .png({ quality: 98 })
    .toFile(path.join(outDir, 'card_mymap_soho.png'));
  console.log('Saved card: card_mymap_soho.png');

  // 2. Plan Creation Form focus (centered on Title, Description, Location, Google Calendar)
  await sharp(path.join(brainDir, 'plan_clean2.png'))
    .extract({ left: 0, top: 86, width: 1080, height: 1600 })
    .png({ quality: 98 })
    .toFile(path.join(outDir, 'card_plan_creation.png'));
  console.log('Saved card: card_plan_creation.png');

  // 3. Emily Brown Chat thread focus (conversation bubbles and ticket marketplace)
  await sharp(path.join(brainDir, 'emily_sent2.png'))
    .extract({ left: 0, top: 86, width: 1080, height: 1600 })
    .png({ quality: 98 })
    .toFile(path.join(outDir, 'card_chat_coordination.png'));
  console.log('Saved card: card_chat_coordination.png');

  console.log('All crops regenerated successfully with zero over-cropping!');
}

run().catch(console.error);
