// fun/respon — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/respon.js)
const __vx = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "autodino",
  "command": [
    "autodino"
  ],
  "category": "fun",
  "desc": "Auto respon jika ada yang menyebut DINO MD",
  "usage": ".autodino on/off",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __vx.plugin("fun/respon", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/respon.js'
  const __vxExports = {};
  const pluginConfig = {
      name: "autodino",
      alias: [],
      category: "fun",
      description: "Auto respon jika ada yang menyebut DINO MD",
      usage: ".autodino on/off",
      example: ".autodino on",
      cooldown: 3
  }
  
  // global agar tidak reset saat hot reload
  if (!global.autodino) global.autodino = false
  
  async function handler(m) {
  
      const text = (m.text || "").toLowerCase()
      const args = text.split(" ")[1]
  
      if (!args) {
          return m.reply(
  `╭─〔 <3 DINO MD AUTO RESPON 〕
  │
  │ [pin] Perintah:
  │ • .autodino on
  │ • .autodino off
  │
  │ DINO MD akan otomatis
  │ merespon jika namanya disebut.
  │
  ╰────────────`
          )
      }
  
      if (args === "on") {
          global.autodino = true
  
          return m.reply(
  `╭─〔 <3 DINO MD 〕
  │
  │ Ara ara~
  │ Auto respon sekarang *AKTIF*
  │
  │ Panggil aku kapan saja
  │ Darling~
  │
  ╰────────────`
          )
      }
  
      if (args === "off") {
          global.autodino = false
  
          return m.reply(
  `╭─〔 DINO MD 〕
  │
  │ Hmph!
  │ Auto respon dimatikan.
  │
  │ Sampai jumpa Darling~
  │
  ╰────────────`
          )
      }
  
  }
  
  async function before(m, { sock }) {
  
      if (!global.autodino) return
  
      const text = (m.text || "").toLowerCase()
  
      const trigger = [
  
          "DINO MD",
          "DINO MD",
          "02",
          "DINO MD",
          "zero2",
          "DINO MD ai",
          "DINO MD ai",
          "bot DINO MD",
          "DINO MD bot",
          "02 ai",
          "darling DINO MD",
          "dinomdoo",
          "DINO MDoo",
          "02 darling",
          "DINO MD chan",
          "dinomd-chan"
  
      ]
  
      if (!trigger.some(v => text.includes(v))) return
  
      const name = m.pushName || "Darling"
  
      const respon = [
  
  `╭─〔 <3 DINO MD 〕
  │
  │ Ara ara~
  │ ${name} memanggilku?
  │
  │ Ada yang bisa
  │ DINO MD bantu?
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Fufu~
  │ Aku mendengar
  │ namaku disebut.
  │
  │ Halo ${name}.
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Eh?
  │ ${name} kangen aku ya?
  │
  │ Darling lucu~
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Ara ara~
  │ Jangan panggil aku
  │ sembarangan.
  │
  │ ...tapi kalau kamu
  │ boleh ${name}.
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Hmph!
  │ Siapa yang memanggil
  │ DINO MD?
  │
  │ Oh ternyata kamu~
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Darling ${name}~
  │ Kamu memanggilku?
  │
  │ Aku datang <3
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Fufu~
  │ Aku merasa
  │ seseorang menyebutku.
  │
  │ Hai ${name}.
  │
  ╰────────────`,
  
  `╭─〔 DINO MD 〕
  │
  │ Eh ${name}!
  │ Kamu memanggil
  │ DINO MD?
  │
  │ Aku disini~
  │
  ╰────────────`
  
  ]
  
      const random = respon[Math.floor(Math.random() * respon.length)]
  
      await sock.sendMessage(m.chat, { text: random }, { quoted: m })
  
  }
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  Object.defineProperty(__vxExports, "before", { enumerable: true, get: () => before });
  return __vxExports
})
