/* примерные цены, заменить на прайс клиента */
window.PRICING = {
  models: {
    hoodie_oversize: { name: 'Худи оверсайз', base: 3800, composition: 'Хлопок пенье, точный состав — в PDF-прайсе', density: 'Футер 3-нитка пенье · 330–380 г/м²', image: 'assets/hoodie.svg' },
    hoodie_classic: { name: 'Худи классика', base: 3600, composition: 'Хлопок пенье, точный состав — в PDF-прайсе', density: 'Футер 3-нитка пенье · 330–380 г/м²', image: 'assets/hoodie.svg' },
    sweatshirt: { name: 'Свитшот', base: 3200, composition: 'Хлопок пенье, точный состав — в PDF-прайсе', density: 'Футер 3-нитка пенье · 330–380 г/м²', image: 'assets/sweatshirt.svg' },
    joggers: { name: 'Джоггеры', base: 3400, composition: 'Хлопок пенье, точный состав — в PDF-прайсе', density: 'Футер 3-нитка пенье · 330–380 г/м²', image: 'assets/joggers.svg' },
    zip_hoodie: { name: 'Зип-худи', base: 4100, composition: 'Хлопок пенье, точный состав — в PDF-прайсе', density: 'Футер 3-нитка пенье · 330–380 г/м²', image: 'assets/zip-hoodie.svg' }
  },
  quantityCoefficients: { 50: 1.24, 100: 1.12, 150: 1, 300: 0.93 },
  printingPerPiece: { embroidery: 420, screen: 260, dtf: 340, label: 90 },
  rushSurchargePerPiece: 650,
  deadlines: { standard: 'Стандарт · ориентир от 14 дней', rush: 'Срочно · срок и возможность уточняются' },
  prints: { embroidery: 'Вышивка', screen: 'Шелкография', dtf: 'DTF', label: 'Жаккардовая бирка' }
};
