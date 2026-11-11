import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const BASE_URL = 'https://static.wixstatic.com/media/';
const OUT_DIR = path.resolve(process.cwd(), 'public/images');
const PARTNERS_DIR = path.resolve(OUT_DIR, 'partners');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}
if (!fs.existsSync(PARTNERS_DIR)) {
  fs.mkdirSync(PARTNERS_DIR, { recursive: true });
}

const assets = [
  // Logo
  { remote: '1daa0e_56c3cd17c67244ecb428e6044c377aa2~mv2.png', local: 'logo.png' },
  // Home
  { remote: '11062b_cb0c4d13153f4008920bb26beda8de0ff000.jpg', local: 'hero.jpg' },
  { remote: 'c837a6_eb322a4179e54d788eef6896e67f05d0~mv2.jpg', local: 'intro.jpg' },
  { remote: 'c837a6_d11c6c437c0f4feb9de8591b42ead168~mv2.jpg', local: 'stats.jpg' },
  { remote: 'c837a6_0f9a4576e86442e3b124952322acdd72~mv2.jpg', local: 'cta-1.jpg' },
  { remote: 'c837a6_159e86d4444649fcada7bff77ae670adf000.png', local: 'cta-2.png' },
  // Why Us
  { remote: 'nsplsh_b64cef9874244e498129f1614dc36d74~mv2.jpg', local: 'why-hero.jpg' },
  { remote: 'c837a6_a56caf65f5424508937c5d7a4ced1619~mv2.jpg', local: 'story.jpg' },
  { remote: '11062b_12f3cfe8ee164992926cabb1b968bff0~mv2.jpg', local: 'believe.jpg' },
  // Services
  { remote: 'nsplsh_916a96927a664d41bfe4dab02e1c6dce~mv2.jpg', local: 'services-hero.jpg' },
  { remote: '11062b_f7233f2920fb46b19efcc0c9dff22157~mv2.jpg', local: 'Coding.jpg' },
  { remote: '4ddbd8_3fb05c7e9a76492fb651225fc3456607~mv2.jpeg', local: 'seo.jpeg' },
  { remote: '4ddbd8_380026d50d964b4399b1b2f370cf2ad5~mv2.jpeg', local: 'Content-Marketing-Make-Sure-You-Avert-These-Mistakes.jpeg' },
  { remote: '4ddbd8_696f6c25318040ccb37d12d17c255a8c~mv2.jpg', local: 'st.jpg' },
  { remote: '4ddbd8_e797b2e01c4e4660a703287630d41168~mv2.png', local: 'B2B-marketers-1.png' },
  { remote: '1daa0e_8ac8eda3e94249a0b41af22b8871a9b1~mv2.jpg', local: 'influencer-g29893d02c_1920.jpg' },
  { remote: '4ddbd8_d1c189f78344483c981cb63cce390c28~mv2.jpg', local: '1643276001918.jpg' },
  { remote: '4ddbd8_6f38a53587be46d0b765700f219d3e1c~mv2.png', local: 'email_marketing_campaign_the_ultimate_guide.png' },
  // Case Studies
  { remote: 'd1c5cd0055c94e3bb1acee9e2fda9f0e.jpg', local: 'case-hero.jpg' },
  // Contact
  { remote: '11062b_c18db2b1461b46f2ad31bae61009fee1f000.jpg', local: 'contact.jpg' },
];

const partnerLogos = [
  '4ddbd8_7fab37fe147043d29207cdd22747701d~mv2.jpg',
  '4ddbd8_03674394e75b48b5acfa0e389833e0a0~mv2.png',
  '4ddbd8_dbf531a3f3354727b232273ee3cde005~mv2.jpg',
  '4ddbd8_cf8df349f9f348f7a8f501a0bd8a1c89~mv2.jpg',
  '4ddbd8_483f1efe816640aaab17be076af5c19a~mv2.png',
  '4ddbd8_6e27d4c6491e4cd7a0378f1083125dc4~mv2.png',
  '4ddbd8_68ec76acbadf44e588e28579c1d73408~mv2.png',
  '4ddbd8_8b566300824e4b6eb7594a396ef7ab69~mv2.png',
  '4ddbd8_148c4a355c004d0a98629a36bf57599e~mv2.png',
  '4ddbd8_a9c74d0d117946b0aa2cca5d8bd9e15a~mv2.jpg',
  '4ddbd8_428fc6f6934b4e5d9cd00db093752d15~mv2.jpg',
  '4ddbd8_bb26cf513c16465fae74a880d44a80a7~mv2.png',
  '4ddbd8_cfe932ec9c07410caeebc133e3d6b584~mv2.jpg',
  '4ddbd8_19dc0b52c2aa42b18ba1774247fa24af~mv2.jpg',
  '4ddbd8_0e655cd0a25a45898c386bb50c7fd96f~mv2.png',
  '4ddbd8_58d752b8ccd0412c9cb5e04e96cff4b6~mv2.png',
  '4ddbd8_8006028adb024f80a81a569ce6b7dcd8~mv2.png',
  '4ddbd8_76ea4e346303447aa4a13199025072e4~mv2.png',
  '4ddbd8_579ad7a6ad9e4650abbc3e9298eb2f9d~mv2.png',
  '4ddbd8_b8ad694b293046ddbbc6b889b310dd69~mv2.png',
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        fs.unlinkSync(dest);
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`Status ${res.statusCode} for ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(true);
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

async function run() {
  console.log('Downloading standard assets...');
  const failed = [];
  for (const item of assets) {
    const url = BASE_URL + item.remote;
    const dest = path.join(OUT_DIR, item.local);
    try {
      await downloadFile(url, dest);
      console.log(`✓ ${item.local}`);
    } catch (err) {
      console.error(`✗ ${item.local}: ${err.message}`);
      failed.push(item.local);
    }
  }

  console.log('\nDownloading partner logos...');
  let index = 1;
  for (const remote of partnerLogos) {
    const ext = path.extname(remote.split('~')[0]) || '.png';
    const local = `partner-${String(index).padStart(2, '0')}${ext}`;
    const url = BASE_URL + remote;
    const dest = path.join(PARTNERS_DIR, local);
    try {
      await downloadFile(url, dest);
      console.log(`✓ ${local} (${remote})`);
    } catch (err) {
      console.error(`✗ ${local} (${remote}): ${err.message}`);
      failed.push(local);
    }
    index++;
  }

  console.log('\nFinished.');
  if (failed.length > 0) {
    console.log('Failed assets:', failed);
  } else {
    console.log('All assets successfully downloaded!');
  }
}

run();
