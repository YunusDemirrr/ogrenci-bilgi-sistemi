const fs = require('node:fs');
const path = require('node:path');
const { XMLParser } = require('fast-xml-parser');

// XML dosyasının konumu
const xmlYolu = path.join(
  __dirname, '../src/data/dersler.xml'
);

// XML dosyasını oku
const xmlVerisi = fs.readFileSync(xmlYolu, 'utf8');

// XML ayrıştırıcısını oluştur
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: ''
});

// XML verisini JavaScript nesnesine dönüştür
const sonuc = parser.parse(xmlVerisi);

// Dersleri al
const dersler = sonuc.dersler.ders;

// JSON dosyasının konumu
const jsonYolu = path.join(
  __dirname, '../src/data/dersler.json'
);

// JSON dosyasını oluştur
fs.writeFileSync(
  jsonYolu,
  JSON.stringify(dersler, null, 2)
);

console.log('XML başarıyla JSON dosyasına dönüştürüldü.');