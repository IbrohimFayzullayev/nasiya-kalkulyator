/**
 * Nasiya (muddatli to'lov) hisobi: ustama faqat oldindan to'lovdan keyin
 * qolgan summaga bir marta qo'shiladi va muddat davomida o'zgarmaydi.
 *
 * @param {object} p
 * @param {number} p.price     Tovar narxi, so'm (butun son)
 * @param {number} [p.prepay]  Oldindan to'lov, so'm (butun son)
 * @param {number} p.markup    Ustama, foizda (masalan 30)
 * @param {number} [p.months]  Muddat, oy (1-60)
 */
export function calculate({ price, prepay = 0, markup, months = 12 }) {
  if (!Number.isSafeInteger(price) || price <= 0) throw new RangeError('price must be a positive integer');
  if (!Number.isSafeInteger(prepay) || prepay < 0 || prepay >= price) throw new RangeError('prepay must be an integer from 0 to below price');
  if (!Number.isFinite(markup) || markup < 0) throw new RangeError('markup must be zero or more');
  if (!Number.isInteger(months) || months < 1 || months > 60) throw new RangeError('months must be an integer from 1 to 60');

  const base = price - prepay;
  const markupAmount = Math.round((base * markup) / 100);
  const financed = base + markupAmount;
  // Oylar teng, yaxlitlash farqi oxirgi to'lovga tushadi: yig'indi doim aniq chiqadi.
  const monthly = Math.floor(financed / months);
  const last = financed - monthly * (months - 1);
  const schedule = Array.from({ length: months }, (_, i) => (i === months - 1 ? last : monthly));

  return { base, markupAmount, financed, total: prepay + financed, monthly, last, schedule };
}
