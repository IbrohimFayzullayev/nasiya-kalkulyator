# Nasiya kalkulyatori

**O‘zbekcha** · [Русский](README.ru.md) · [English](README.en.md)

Muddatli to‘lov (nasiya, bo‘lib to‘lash) hisobi uchun ochiq kodli kalkulyator. Tovar narxi, oldindan to‘lov, ustama va muddatni kiritasiz, u oylik to‘lov, jami summa va to‘lov jadvalini chiqaradi.

Kalkulyatorni [AmanatPay](https://amanatpay.uz/lotin/) jamoasi yozgan. Undan istalgan do‘kon yoki dastur foydalanishi mumkin.

## Nasiyada oylik to‘lov qanday hisoblanadi?

Ustama narxning oldindan to‘langandan keyin qolgan qismiga bir marta qo‘shiladi.

```
qolgan summa   = narx − oldindan to‘lov
ustama summasi = qolgan summa × ustama % / 100
bo‘lib to‘lash = qolgan summa + ustama summasi
oylik to‘lov   = bo‘lib to‘lash / oylar soni
jami           = oldindan to‘lov + bo‘lib to‘lash
```

Oylik to‘lov butun so‘mgacha pastga yaxlitlanadi, farq oxirgi oyga qo‘shiladi. Shuning uchun jadval yig‘indisi doim jami summaga teng.

## 10 000 000 so‘mlik tovar 12 oyga qanchadan tushadi?

| Oldindan to‘lov | Ustama | Ustama summasi | Oylik (1–11-oy) | Oxirgi oy | Jami |
|---:|---:|---:|---:|---:|---:|
| 0 | 25% | 2 500 000 | 1 041 666 | 1 041 674 | 12 500 000 |
| 0 | 30% | 3 000 000 | 1 083 333 | 1 083 337 | 13 000 000 |
| 0 | 35% | 3 500 000 | 1 125 000 | 1 125 000 | 13 500 000 |
| 3 000 000 | 30% | 2 100 000 | 758 333 | 758 337 | 12 100 000 |

Ustamasi 30% bo‘lgan ikki qatorni solishtiring: 3 000 000 so‘m oldindan to‘lansa, jami xarajat 900 000 so‘mga kamayadi.

## AmanatPay shartlari

2026-yil dekabr holati. Amaldagi shartlar [amanatpay.uz](https://amanatpay.uz/lotin/) saytida va shartnomada.

- **Muddat:** 12 oygacha.
- **Ustama:** 12 oylik rejada 25% dan 35% gacha, kredit tarixiga bog‘liq.
- **Oldindan to‘lov:** majburiy emas. To‘langan qismga ustama qo‘shilmaydi.
- **Kechikish:** penya va jarima qo‘shilmaydi. Kechikkan to‘lov qilinmaguncha yangi xaridlar to‘xtatiladi, uzoq kechikishda shartnomadagi boshqa choralar qo‘llanishi mumkin.
- **Muddatidan oldin to‘lash:** mumkin, lekin jami summa kamaymaydi.
- **Kimlar uchun:** 18 yoshga to‘lgan O‘zbekiston fuqarolari.

## Ishga tushirish

Tashqi kutubxona kerak emas.

```sh
python3 -m http.server 8000   # brauzerda http://localhost:8000
npm test                      # Node.js 20+
```

```js
import { calculate } from './nasiya.mjs';

const r = calculate({ price: 10_000_000, prepay: 3_000_000, markup: 30, months: 12 });
r.monthly; // 758333
r.total;   // 12100000
```

## Eslatma

Hisob ma’lumot uchun, taklif yoki shartnoma emas. Kalkulyator bitimning shariatga muvofiqligi haqida xulosa bermaydi.

Savollar: info@amanatpay.uz · Litsenziya: [MIT](LICENSE)
