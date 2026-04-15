const Blockchain = require('./classes/Blockchain');
const Block = require('./classes/Block');

console.log(`
╔══════════════════════════════════════════════════════════════════════╗
║                  ⛓️  BLOCKCHAIN SIMULYATORI  ⛓️                      ║
║                                                                      ║
║          SHA-256 Hash va Proof-of-Work Mining bilan                 ║
╚══════════════════════════════════════════════════════════════════════╝
`);

// ═══════════════════════════════════════════════════════════════════════
// 1️⃣ Blockchain yaratish (difficulty = 4, demak hash 0000 bilan boslanishi kerak)
// ═══════════════════════════════════════════════════════════════════════
console.log('\n📍 1-QADAM: Blockchain yaratilmoqda (Difficulty: 4)...\n');
const blockchain = new Blockchain(4);

// ═══════════════════════════════════════════════════════════════════════
// 2️⃣ Yangi bloklar qo'shish va mining
// ═══════════════════════════════════════════════════════════════════════
console.log('\n📍 2-QADAM: Yangi bloklar qo\'shilmoqda...\n');

// Birinchi blok
const block1 = new Block(1, 'Birinchi tranzaksiya: Ali -> Bo\'bo 50 coin');
blockchain.addBlock(block1);

// Ikkinchi blok
const block2 = new Block(2, 'Ikkinchi tranzaksiya: Bo\'bo -> Fatima 30 coin');
blockchain.addBlock(block2);

// Uchinchi blok
const block3 = new Block(3, 'Uchinchi tranzaksiya: Fatima -> Ali 15 coin');
blockchain.addBlock(block3);

// ═══════════════════════════════════════════════════════════════════════
// 3️⃣ Blockchain ko'rsatish
// ═══════════════════════════════════════════════════════════════════════
blockchain.displayChain();

// ═══════════════════════════════════════════════════════════════════════
// 4️⃣ Zanjir validatsiyasini tekshirish (hammasi to'g'ri)
// ═══════════════════════════════════════════════════════════════════════
console.log('📍 3-QADAM: Zanjir validatsiyasini tekshirish...\n');
console.log(`╔═══════════════════════════════════════════════╗`);
console.log(`║  Zanjir to'g'ri va buzilmagan?               ║`);
const isValid1 = blockchain.isChainValid();

if (isValid1) {
  console.log(
    `║  ✅ HA! Barcha bloklar to'g'ri va bog'langan    ║`
  );
} else {
  console.log(
    `║  ❌ YO'Q! Zanjirda muammo bor                   ║`
  );
}
console.log(`╚═══════════════════════════════════════════════╝\n`);

// ═══════════════════════════════════════════════════════════════════════
// 5️⃣ Zanjirni buzish (data o'zgartirish)
// ═══════════════════════════════════════════════════════════════════════
console.log('📍 4-QADAM: Zanjirni buzish (Block 1 data o\'zgartirilmoqda)...\n');

console.log('⚠️  XAVFLI OPERATSIYA: Block 1 data buzilmoqda!\n');
blockchain.chain[1].data = 'BUZILGAN: Ali -> Bo\'bo 1000 coin (XOM!)';

console.log(`Yangilangan block 1 ma'lumot:
  Eski ma'lumot: "Birinchi tranzaksiya: Ali -> Bo'bo 50 coin"
  Yangi ma'lumot: "${blockchain.chain[1].data}"\n`);

// ═══════════════════════════════════════════════════════════════════════
// 6️⃣ Zanjir validatsiyasini qayta tekshirish (endi xato bo'ladi)
// ═══════════════════════════════════════════════════════════════════════
console.log('📍 5-QADAM: Buzilgan zanjirni validatsiya qilish...\n');
console.log(`╔════════════════════════════════════════════════════╗`);
console.log(`║  Zanjir hali ham to'g'ri va buzilmagan?           ║`);

const isValid2 = blockchain.isChainValid();

if (!isValid2) {
  console.log(
    `║  ✅ YAXSHI! Blockchain buzilgan bo'lgan aniqlandi ║`
  );
} else {
  console.log(
    `║  ❌ XOM! Fuzilshing aniqlanmadi (BUG)           ║`
  );
}
console.log(`╚════════════════════════════════════════════════════╝\n`);

// ═══════════════════════════════════════════════════════════════════════
// 7️⃣ Qo'shimcha ma'lumot
// ═══════════════════════════════════════════════════════════════════════
console.log(`
╔════════════════════════════════════════════════════════════════════════╗
║                        📊 STATISTIKA                                   ║
╚════════════════════════════════════════════════════════════════════════╝

📈 Zanjirdagi bloklar soni:  ${blockchain.chain.length}

⛏️  Mining qiynligi (difficulty):  ${blockchain.difficulty}
   (Hash 0000 bilan boslanishi kerak)

🔐 Zanjirdagi hammasi nonclar:
${blockchain.chain
  .map((block, i) => `   Block ${i}: nonce = ${block.nonce}`)
  .join('\n')}

💡 XULOSA:
   • Data buzilsa, block hash noto'g'ri bo'ladi
   • Hash noto'g'ri bo'lsa, zanjir validatsiya qilinmaydi
   • Bu blockchain xavfsizligi!
   
╔════════════════════════════════════════════════════════════════════════╗
║                 ✅ DEMO MUVAFFAQIYATLI TUGADI!                        ║
╚════════════════════════════════════════════════════════════════════════╝
`);
