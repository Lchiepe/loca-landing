const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const brainDir = 'C:\\Users\\lorec\\.gemini\\antigravity\\brain\\e29da4b8-f6eb-4a9f-b631-9d11ae8006cf';
const outDir = 'C:\\Users\\lorec\\loca-landing\\public\\assets\\screenshots';

const crops = [
  {
    src: 'mymap_ny.png',
    dest: 'clean_mymap_soho_nyc.png',
    // Crop status bar (y: 0 to 125) and bottom nav buttons (y > 2185)
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'mymap_ny_nearby2.png',
    dest: 'clean_mymap_nearby_nyc.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'mymap_searched.png',
    dest: 'clean_mymap_downtown_toronto.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'mymap_crowd_pin.png',
    dest: 'clean_mymap_crowd_event.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'plan_clean2.png',
    dest: 'clean_plan_creation_form.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'create_plan_bottom.png',
    dest: 'clean_plan_communities.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'planner_day_mode.png',
    dest: 'clean_planner_day_schedule.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'plan_detail_card.png',
    dest: 'clean_planner_modal_sync.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'chats_discover.png',
    dest: 'clean_generic_accounts.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  },
  {
    src: 'emily_sent2.png',
    dest: 'clean_chat_coordination.png',
    extract: { left: 0, top: 125, width: 1080, height: 2060 }
  }
];

async function run() {
  for (const c of crops) {
    const srcPath = path.join(brainDir, c.src);
    const destPath = path.join(outDir, c.dest);
    if (!fs.existsSync(srcPath)) {
      console.warn(`File not found: ${srcPath}`);
      continue;
    }
    await sharp(srcPath)
      .extract(c.extract)
      .png({ quality: 95 })
      .toFile(destPath);
    console.log(`Saved: ${c.dest}`);
  }
  console.log('All crops processed successfully!');
}

run().catch(console.error);
