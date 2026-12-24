/*
-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-
 * © : CREATOR : DINO MD
 * © : CHANNEL : https://whatsapp.com/channel/0029VbE7ZOaBKfiAt0K1qB0b
-_-_-_-_-_-( Jangan hapus Credit )_-_-_-_-_-_-_-
*/

const ownerHelper = require('./ownerHelper');

const configHelper = {
    get bot() {
        const ownerClean = ownerHelper.getSettingsOwners()[0] || String(global.ownerNumber || '').replace(/[^0-9]/g, '');
        return {
            name: global.botname || 'DINO MD',
            number: ownerClean,
            developer: global.namaOwner || 'DINO MD',
            version: global.version || global.versi || '14.0.0'
        };
    },
    get owner() {
        const allOwners = ownerHelper.getAllOwnerNumbers({ includeBot: false });
        return {
            name: global.namaOwner || 'DINO MD',
            number: allOwners.length > 0 ? allOwners : [String(global.ownerNumber || '').replace(/[^0-9]/g, '')].filter(Boolean)
        };
    },
    get saluran() {
        return {
            id: global.linkSaluran || 'https://whatsapp.com/channel/0029VbE7ZOaBKfiAt0K1qB0b',
            name: global.namaSaluran || global.botname || 'DINO MD'
        };
    },
    APIkey: {
        neoxr: '',
        lolhuman: '',
        betabotz: '',
        google: ''
    },
    get sticker() {
        return {
            packname: global.packname || 'DINO MD',
            author: global.author || 'DINO MD Bot WhatsApp'
        };
    },
    imgbbKey: '2e2bcb7d6e18dc7c69e35fd50b6dfd84'
};

configHelper.config = configHelper;
configHelper.getConfig = () => configHelper;
configHelper.getDatabase = () => (global.db || {});
configHelper.isOwner = (sender) => ownerHelper.isOwnerCheck(sender);
configHelper.isPremium = (sender) => (typeof global.isPrem === 'function' ? global.isPrem(sender) : false);

module.exports = configHelper;
