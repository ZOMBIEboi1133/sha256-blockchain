const crypto = require('crypto');

/**
 * Block klassi - Blockchain zanjirining bir bo'lagi
 * Har bir block o'z hash, previousHash, va data ni saqlaydi
 */
class Block {
  /**
   * Block konstruktori
   * @param {number} index - Blok tartibi
   * @param {string} data - Blokda saqlangan ma'lumot
   * @param {string} previousHash - Oldingi blokni hash qiymati
   */
  constructor(index, data, previousHash = '0') {
    this.index = index;
    this.timestamp = Date.now();
    this.data = data;
    this.previousHash = previousHash;
    this.nonce = 0; // Proof-of-Work uchun

    // Hash qiymatini hisoblang
    this.hash = this.calculateHash();
  }

  /**
   * Blokni SHA-256 orqali hash qilish
   * @returns {string} Hashed qiymat (hexadecimal format)
   */
  calculateHash() {
    const dataToHash = JSON.stringify({
      index: this.index,
      timestamp: this.timestamp,
      data: this.data,
      previousHash: this.previousHash,
      nonce: this.nonce
    });

    return crypto
      .createHash('sha256')
      .update(dataToHash)
      .digest('hex');
  }

  /**
   * Proof-of-Work: Blokni mining qilish
   * Zerolardan boshlanuvchi hash topmaydi
   * @param {number} difficulty - Nechta nol kerak bo'lsin (qiyin darajasi)
   */
  mineBlock(difficulty) {
    const target = '0'.repeat(difficulty);

    console.log(
      `⛏️  Mining blok ${this.index} (difficulty: ${difficulty}) ...`
    );

    let attempts = 0;
    const startTime = Date.now();

    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
      attempts++;

      // Har 100,000 urinishdan keyin ko'rsatish
      if (attempts % 100000 === 0) {
        console.log(
          `  → ${attempts.toLocaleString()} urinishlar, hash: ${this.hash}`
        );
      }
    }

    const mineTime = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(
      `✅ Blok mining tugandi!\n   ✓ Nonce: ${this.nonce}\n   ✓ Vaqt: ${mineTime}s\n   ✓ Hash: ${this.hash}\n`
    );
  }
}

module.exports = Block;
