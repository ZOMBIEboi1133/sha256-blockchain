const Block = require('./Block');

/**
 * Blockchain klassi - Barcha bloklar zanjirini boshqaradi
 */
class Blockchain {
  /**
   * Blockchain konstruktori
   * @param {number} difficulty - Mining qiynligi (nechta nol kerak bo'lsin)
   */
  constructor(difficulty = 4) {
    this.chain = [];
    this.difficulty = difficulty;

    // Genesis blok yaratish
    this.createGenesisBlock();
  }

  /**
   * Birinchi blok (Genesis Block) yaratish
   * Hech qanday previousHash ni o'z ichiga olmaydi
   */
  createGenesisBlock() {
    const genesisBlock = new Block(0, 'Genesis Blok - Zanjir boshlanishi', '0');
    genesisBlock.mineBlock(this.difficulty);
    this.chain.push(genesisBlock);
  }

  /**
   * Zanjirdagi so'nggi blokni olish
   * @returns {Block} So'nggi blok
   */
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  /**
   * Yangi blokni zanjirga qo'shish
   * @param {Block} newBlock - Qo'shish uchun yangi blok
   */
  addBlock(newBlock) {
    // Oldingi blokni hash qiymatini o'rnatish
    newBlock.previousHash = this.getLatestBlock().hash;

    // Yangi blok mining qilish
    newBlock.mineBlock(this.difficulty);

    // Blokni zanjirga qo'shish
    this.chain.push(newBlock);
  }

  /**
   * Butun zanjirni validatsiya qilish
   * Har bir blokni tekshiradi va oldingi blok bilan bog'lanishini ko'radi
   * @returns {boolean} Zanjir to'g'ri bo'lsa true, buzilgan bo'lsa false
   */
  isChainValid() {
    // Barcha bloklar bo'yicha loop
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // 1. Joriy blokni hash qiymatini tekshirish
      if (currentBlock.hash !== currentBlock.calculateHash()) {
        console.error(
          `❌ Block ${i} da XATO: Hash noto'g'ri!`
        );
        console.error(
          `   Kutilgan hash: ${currentBlock.calculateHash()}`
        );
        console.error(`   Hozirgi hash: ${currentBlock.hash}`);
        return false;
      }

      // 2. previousHash ning oldingi blok hash bilan mos kelishini tekshirish
      if (currentBlock.previousHash !== previousBlock.hash) {
        console.error(
          `❌ Block ${i} da XATO: previousHash noto'g'ri!`
        );
        console.error(`   Kutilgan previousHash: ${previousBlock.hash}`);
        console.error(`   Hozirgi previousHash: ${currentBlock.previousHash}`);
        return false;
      }

      // 3. Hash Proof-of-Work talabini qanoatlantirish
      if (!currentBlock.hash.startsWith('0'.repeat(this.difficulty))) {
        console.error(
          `❌ Block ${i} da XATO: Proof-of-Work talabini qanoatlantirilmagan!`
        );
        return false;
      }
    }

    return true;
  }

  /**
   * Zanjiring barcha bloklar ma'lumotlarini ko'rsatish (debugging uchun)
   */
  displayChain() {
    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║         📦 BLOCKCHAIN ZANJIRI - BARCHA BLOKLAR              ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');

    this.chain.forEach((block, index) => {
      console.log(`┌─ BLOCK #${index} ${'─'.repeat(48)}`);
      console.log(`│ 🔢 Index:       ${block.index}`);
      console.log(`│ 📅 Timestamp:   ${new Date(block.timestamp).toLocaleString()}`);
      console.log(`│ 📝 Data:        ${block.data}`);
      console.log(`│ 🔐 Hash:        ${block.hash}`);
      console.log(`│ 🔗 Previous:    ${block.previousHash}`);
      console.log(`│ ⚙️  Nonce:       ${block.nonce}`);
      console.log(
        `└${'─'.repeat(57)}\n`
      );
    });
  }
}

module.exports = Blockchain;
