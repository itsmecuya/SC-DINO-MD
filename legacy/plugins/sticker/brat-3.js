// sticker/brat — satu file: metadata + kode fitur (gabungan dari engine4/plugins/sticker/brat.js)
const __vx = require("../../lib/adapter/e4.js")
const __meta = {
  "name": "menusticker",
  "command": [
    "menusticker",
    "stikermenu",
    "listmenustiker",
    "liststiker"
  ],
  "category": "sticker",
  "desc": "Menu sticker DINO MD",
  "usage": ".menusticker",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/sticker").split('\\').join('/')
module.exports = __vx.plugin("sticker/brat", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/brat.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const { getAssetBuffer } = require("../../lib/ext/src/lib/dinomd-asset-manager.e4.js");
  const { runMenuLoading } = require("../../lib/ext/src/lib/menu-loading.js");
  const config = __vxDef(require("../../lib/ext/config.e4.js"));
  const { prepareWAMessageMedia, generateWAMessageFromContent, jidNormalizedUser } = require("@whiskeysockets/baileys");
  const pluginConfig = {
    name: "menusticker",
    alias: ["stikermenu", "listmenustiker", "liststiker"],
    category: "sticker",
    description: "Menu sticker DINO MD",
    usage: ".menusticker",
    example: ".menusticker",
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 10,
    energi: 1,
    isEnabled: true,
  };
  
  const BRAT_VARIANTS = [
    { title: "[populer]Gojo", description: "Sticker Gojo dengan teks", command: "gojo", sample: "DINO MD gamink" },
    { title: "[gurita]Squid", description: "Sticker papan Squid dengan teks", command: "squid", sample: "DINO MD gamink" },
    { title: "[orang]Upin", description: "Sticker papan Upin dengan teks", command: "upin", sample: "DINO MD gamink" },
    { title: "[bunga]Vermeil", description: "Sticker Vermeil dengan teks", command: "vermeil", sample: "DINO MD gamink" },
    { title: "[bunga]Cewek", description: "Sticker cewek dengan teks", command: "cewek", sample: "DINO MD gamink" },
    { title: "[txt]Teks Brat", description: "Sticker Brat dari teks", command: "tekss", sample: "DINO MD gamink" },
    { title: "[video]Teks Video", description: "Sticker video teks animated", command: "teksvid", sample: "DINO MD gamink" },
    { title: "[video]Teks Video 2", description: "Sticker video teks versi 2", command: "teksvid2", sample: "DINO MD gamink" },
    { title: "[video]Gojo Video", description: "Sticker video Gojo", command: "gojovid", sample: "DINO MD gamink" },
    { title: "[video]Vermeil Video", description: "Sticker video Vermeil", command: "vermeilvid", sample: "DINO MD gamink" },
  ];
  
  function buildVariantRows(prefix) {
    return BRAT_VARIANTS.map((item) => {
      const sample = item.sample || "DINO MD gamink";
      const commandText = `${prefix}${item.command} ${sample}`;
      return {
        title: item.title,
        description: `${item.description} • ${commandText}`,
        id: commandText,
      };
    });
  }
  
  async function sendBratList(m, sock, prefix) {
    const caption =
      "✦ *LIST MENU STIKER DINO MD*\n\nPilih jenis stiker atau gunakan command sesuai format yang tersedia.";
    const buttons = [
      {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: "MENU STIKER",
          sections: [
            {
              title: "STIKER DINO MD",
              rows: buildVariantRows(prefix),
            },
          ],
        }),
      },
    ];
  
    await sock.sendButton(m.chat, getAssetBuffer("DINO MD"), caption, m, {
      buttons,
      footer: "DINO MD • Sticker Menu",
    });
  }
  
  async function sendBratMenu(m, sock, prefix) {
    const caption =
      "✦ *MENU STIKER DINO MD* ✦\n\nGunakan tombol *LIST MENU STIKER* untuk melihat semua fitur stiker.";
    const buttons = [
      {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: "LIST MENU STIKER",
          sections: [
            {
              title: "STIKER DINO MD",
              rows: buildVariantRows(prefix),
            },
          ],
        }),
      },
    ];
  
    await sock.sendButton(m.chat, getAssetBuffer("DINO MD"), caption, m, {
      buttons,
      footer: "DINO MD • Sticker",
    });
  }
  
  async function handler(m, { sock }) {
    await runMenuLoading(sock, m.chat, "menu stiker");
    const prefix = m.prefix || config.command?.prefix || ".";
    const args = (m.args || []).join(" ").trim().toLowerCase();
    if (args === "list" || args === "menu") {
      return sendBratList(m, sock, prefix);
    }
    await sendBratMenu(m, sock, prefix);
  }
  
  
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  return __vxExports
})
