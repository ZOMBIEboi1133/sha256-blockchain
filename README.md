# ⛓️ BLOCKCHAIN SIMULYATORI

Oddiy lekin to'liq blockchain simulyatori - **SHA-256 hash**, **Proof-of-Work mining** va **zanjir validatsiyasi** bilan qurilgan.

## 📋 Mundarija

- [Ishga tushirish](#-ishga-tushirish)
- [Fayl strukturasi](#-fayl-strukturasi)
- [Asosiy tushunchalar](#-asosiy-tushunchalar)
- [Kod tafsilotlari](#-kod-tafsilotlari)
- [Chiqishi misoli](#-chiqishi-misoli)

---

## 🚀 Ishga tushirish

### Talablar
- **Node.js** (v12 va undan yuqori)
- npm (Node.js bilan birga o'rnatiladi)

### O'rnatish va ishga tushirish

```bash
# Loyihani yuklab olish
cd /home/goat/Desktop/5-topshiriq

# Loyihani ishga tushirish
npm start

# Yoki to'g'ridan to'g'ri
node index.js
```

Konsolda blockchain simulator o'z ishini boshlab beradi!

---

## 📁 Fayl strukturasi

```
5-topshiriq/
├── package.json           # Loyihani konfiguratsiyasi
├── index.js              # Bosh fayl - demo script
├── README.md             # Bu faylning o'zi
└── classes/
    ├── Block.js          # Block klassi
    └── Blockchain.js     # Blockchain klassi
```

---

## 💡 Asosiy tushunchalar

### 1. **Block Nima?**

Block - blockchain zanjirining bir bo'lagi. Har bir block saqlaydi:

- **index**: Blokni tartibi (0, 1, 2, ...)
- **timestamp**: Blok yaratilgan vaqti
- **data**: Saqlangan ma'lumot (tranzaksiya, xabar, va h.k.)
- **previousHash**: Oldingi blokni SHA-256 hash qiymati
- **hash**: Joriy blokni o'z SHA-256 hash qiymati
- **nonce**: "Number used once" - Proof-of-Work uchun raqam

```javascript
Blok struktura:
{
  index: 1,
  timestamp: 1642345600000,
  data: "Birinchi tranzaksiya",
  previousHash: "0000abcd1234...",
  hash: "0000def5678...",
  nonce: 2547
}
```

### 2. **Hash Nima?**

Hash - ma'lumotni qisqa, unikal "otpечатка" qilish. **SHA-256** xashing algoritmi:

- Istagan o'lchamdagi ma'lumotdan **64 xonali** hexadecimal qiymat yaratadi
- Data bir-bitta harfa o'zgarsa, butun hash o'zgaradi
- Umuman aniqlang, balki forward hisoblash qiyin

```
Input:  "Salom, Blockchain!"
SHA-256: 3a4f9e2b1c8d5e6a7f9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e

Input:  "Salom, blockchain!" (kichik harfa)
SHA-256: 9f1e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0

⭐ E'tibor: Faqat bitta harf o'zgarsa, butun hash o'zgaradi!
```

### 3. **Proof-of-Work Nima?**

Proof-of-Work (PoW) - blok mining uchun hisoblash muammosi. Bitcoin va boshqa blockchainlar ishlatadilar:

- **Maqsad**: Noncni topish kerakki, hash qo'shimcha nollar bilan boslansin
- **Qiynligi**: Nechta nol kerak (difficulty = 4 → "0000" kerak)
- **Orqali tavsif**: 

```
Nonce = 0, hash = "2a3f4b5c..." ❌ (to'g'ri emas)
Nonce = 1, hash = "1b4e5c6d..." ❌ (to'g'ri emas)
...
Nonce = 2547, hash = "0000def5..." ✅ (to'g'ri! 4 nol bilan boslanadi)

"Ushbu blocka 2547 marta hash qilish kerak bo'ldi!"
```

**Nima uchun kerak?**
- Mining muhimmi: Zarori esa hisoblash kerak (vaqt sarflanadi)
- Blockchain dastiqishinlik (security): Eski blokni o'zgartirish juda qiyin
- Bitcoin: ~10 daqiqada 1 blok, difficulty dinamik

### 4. **Zanjir (Chain) Nima?**

Blocklar ketma-ketligi, har birida oldingi blokni hash qiymati:

```
Genesis Block    Block 1          Block 2
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ index: 0    │  │ index: 1    │  │ index: 2    │
│ hash: 0000ab│  │ hash: 0000cd│  │ hash: 0000ef│
│ prev: "0"   │  │ prev: 0000ab│  │ prev: 0000cd│
└─────────────┘  └─────────────┘  └─────────────┘
       │                 │                 │
       └─────────────────┴─────────────────┘
       Zanjir bog'lanishi (chain linkage)
```

### 5. **Zanjir Validatsiyasi (Validation) Nima?**

Blockchain noto'g'riligini tekshirish:

```javascript
isChainValid() {
  for (int i = 1; i < chain.length; i++) {
    // 1. Block hash qiymati to'g'ri mi?
    if (currentBlock.hash != currentBlock.calculateHash())
      return FALSE // ❌ Data buzilgan!
    
    // 2. previousHash oldingi blok hash bilan mos keladi mi?
    if (currentBlock.previousHash != previousBlock.hash)
      return FALSE // ❌ Zanjir buzilgan!
    
    // 3. Proof-of-Work talabi qanoatlandi mi?
    if (!currentBlock.hash.startsWith("0000"))
      return FALSE // ❌ Mining noto'g'ri!
  }
  
  return TRUE // ✅ Barcha to'g'ri!
}
```

### 6. **Ma'lumot O'zgarganda Nima Boladi?**

Agar bir blokni data o'zgarsa:

```
AWAL:
Block 1: data = "50 coin", hash = "0000abc123"
Block 2: data = "30 coin", hash = "0000def456", prev = 0000abc123 ✅

BUZILGAN:
Block 1: data = "1000 coin" 🚨
         hash = "0000abc123" (ESKI! Eskisini o'zgarmagim!)

Validatsiya:
✗ Block 1 hash recalculated: "9999xyz789" ≠ "0000abc123"
✗ Block 2 previousHash: "0000abc123" ≠ "9999xyz789"
✗ Zanjir BUZILGAN! 🚨

"Shuning uchun blockchain xavfsiz!"
```

---

## 🔧 Kod tafsilotlari

### Block.js

```javascript
class Block {
  constructor(index, data, previousHash = '0') {
    this.index = index;
    this.timestamp = Date.now();
    this.data = data;
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = this.calculateHash();
  }

  // SHA-256 orqali hash qilish
  calculateHash() {
    return crypto.createHash('sha256')
      .update(JSON.stringify({...}))
      .digest('hex');
  }

  // Proof-of-Work mining
  mineBlock(difficulty) {
    while (this.hash.substring(0, difficulty) !== target) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
  }
}
```

**Asosiy metodlar:**
- `calculateHash()` - SHA-256 orqali hash hisoblash
- `mineBlock(difficulty)` - Proof-of-Work mining (noncni topish)

### Blockchain.js

```javascript
class Blockchain {
  constructor(difficulty = 4) {
    this.chain = [];
    this.difficulty = difficulty;
    this.createGenesisBlock();
  }

  createGenesisBlock() {
    // Birinchi blok yaratish va mining
  }

  addBlock(newBlock) {
    // Blokni mining qilib zanjirga qo'shish
  }

  isChainValid() {
    // Zanjirning to'griligini tekshirish
  }
}
```

**Asosiy metodlar:**
- `createGenesisBlock()` - Birinchi blok yaratish
- `addBlock()` - Yangi blok qo'shish va mining
- `isChainValid()` - Zanjir validatsiyasi
- `displayChain()` - Konsolda ko'rsatish

### index.js

Demo script:
1. Blockchain yaratish
2. 3 ta blok qo'shish va mining
3. Zanjir ko'rsatish
4. Validatsiya tekshirish
5. Data buzish
6. Buzilgan zanjir validatsiyasi

---

## 📊 Chiqishi misoli

```
╔══════════════════════════════════════════════════════════════════════╗
║                  ⛓️  BLOCKCHAIN SIMULYATORI  ⛓️                      ║
║                                                                      ║
║          SHA-256 Hash va Proof-of-Work Mining bilan                 ║
╚══════════════════════════════════════════════════════════════════════╝

📍 1-QADAM: Blockchain yaratilmoqda (Difficulty: 4)...

⛏️  Mining blok 0 (difficulty: 4) ...
✅ Blok mining tugandi!
   ✓ Nonce: 2387
   ✓ Vaqt: 0.45s
   ✓ Hash: 0000f3a2...

⛏️  Mining blok 1 (difficulty: 4) ...
✅ Blok mining tugandi!
   ✓ Nonce: 5234
   ✓ Vaqt: 1.23s
   ✓ Hash: 00006b8e...

...

📍 3-QADAM: Zanjir validatsiyasini tekshirish...

╔═══════════════════════════════════════════════╗
║  Zanjir to'g'ri va buzilmagan?                ║
║  ✅ HA! Barcha bloklar to'g'ri va bog'langan  ║
╚═══════════════════════════════════════════════╝

📍 4-QADAM: Zanjirni buzish (Block 1 data o'zgartirilmoqda)...

⚠️  XAVFLI OPERATSIYA: Block 1 data buzilmoqda!

📍 5-QADAM: Buzilgan zanjirni validatsiya qilish...

❌ Block 1 da XATO: Hash noto'g'ri!
   Kutilgan hash: 0000cd4...
   Hozirgi hash: 9999ab7...

╔════════════════════════════════════════════════════╗
║  Zanjir hali ham to'g'ri va buzilmagan?            ║
║  ✅ YAXSHI! Blockchain buzilgan bo'lgan aniqlandi  ║
╚════════════════════════════════════════════════════╝
```

---

## 🎓 O'rganiladigman Narsalar

Bu loyihadan quyidagilarni o'rganish mumkin:

1. **Cryptografi**: SHA-256 hashing
2. **Consensus Algoritmi**: Proof-of-Work
3. **Data Strukturalari**: Chain (zanjir)
4. **Validation Logic**: Integrityni tekshirish
5. **Performance**: Mining vaqti
6. **Node.js**: crypto moduli

---

## 🔒 Blockchain Xavfsizligi

**Nima uchun xavfsiz?**

1. **Immutability** (O'zgarmasligi): Eski blokni o'zgartirsa hash o'zgaradi
2. **Chain Integrity**: Hash buzilsa, keyingi bloklari ham buziladi
3. **Proof-of-Work**: Mining qiyin, sohta qilish juda qiyin
4. **Transparency**: Barcha bloklar ko'rinib turibdi

**Misol:**
- Blok #100 ni o'zgartirish uchun
- Blok #100-#final daricha qayta mining qilish kerak
- Hammani to'g'ri hash qilish kerak
- Juda qiyin va vaqt sarflagich!

---

## 🚀 Keyingi Qadamlar

Agar loyiha rivojlantirilsa:

- [ ] Transactions (tranzaksiyalar)
- [ ] Merkle Tree
- [ ] P2P Network
- [ ] Smart Contracts
- [ ] Wallet
- [ ] Real mining
- [ ] WebSocket o'rnatish

---

## 📄 Litsenziya

MIT License

---

## 👨‍💻 Muallif

Senior JavaScript Developer

**Yaratilgan:** 2026-04-15

---

## ❓ Savol-Javob

**S: Nima uchun Genesis blokni previousHash = "0"?**
J: Genesis blok - birinchi blok, oldingi blok yo'q. Shuning uchun "0" yoki "null".

**S: Nima uchun Proof-of-Work mining kerak?**
J: Blok yaratish juda qiyin qilish bilansiz ma'lumot o'zgartirilgan aniqlanadi.

**S: Nima uchun kichik difficulty qo'llanma?**
J: Mashinaning tezligiga qarab. Real Bitcoin ~2^32 difficulty!

**S: Blockchain real dunoda qanday ishlaydi?**
J: Bir xil, lekin tarmoqda (network) ko'p node barcha validatsiya qiladi.

---

Barokalla foydalanish uchun! 🎉
