# Nasiya instalment calculator

[O‘zbekcha](README.md) · [Русский](README.ru.md) · **English**

An open-source calculator for nasiya, the instalment purchases common in Uzbekistan. Enter the item price, down payment, markup and term to get the monthly payment, the total and a payment schedule.

It is written by the [AmanatPay](https://amanatpay.uz/en/) team. Any shop or app can use it.

## How is a nasiya monthly payment calculated?

The markup is added once, to the amount left after the down payment.

```
remaining      = price − down payment
markup amount  = remaining × markup % / 100
financed       = remaining + markup amount
monthly        = financed / months
total          = down payment + financed
```

The monthly payment is rounded down to a whole soum and the difference goes into the last month, so the schedule always adds up to the financed amount.

## What does a 10,000,000 UZS item cost per month over 12 months?

| Down payment | Markup | Markup amount | Monthly (1–11) | Last month | Total |
|---:|---:|---:|---:|---:|---:|
| 0 | 25% | 2,500,000 | 1,041,666 | 1,041,674 | 12,500,000 |
| 0 | 30% | 3,000,000 | 1,083,333 | 1,083,337 | 13,000,000 |
| 0 | 35% | 3,500,000 | 1,125,000 | 1,125,000 | 13,500,000 |
| 3,000,000 | 30% | 2,100,000 | 758,333 | 758,337 | 12,100,000 |

Compare the two 30% rows: paying 3,000,000 UZS upfront lowers the total by 900,000 UZS.

## AmanatPay terms

As of December 2026. The terms in force are on [amanatpay.uz](https://amanatpay.uz/en/) and in the contract.

- **Term:** up to 12 months.
- **Markup:** 25% to 35% on the 12-month plan, depending on credit history.
- **Down payment:** optional. No markup is added to the part paid upfront.
- **Late payment:** no penalties or fines are added. New purchases are paused until the overdue payment is made, and other measures in the contract may apply to long delays.
- **Early payment:** allowed, but it does not reduce the total.
- **Who can apply:** citizens of Uzbekistan aged 18 or over.

## Run it

There are no dependencies.

```sh
python3 -m http.server 8000   # open http://localhost:8000
npm test                      # Node.js 20+
```

```js
import { calculate } from './nasiya.mjs';

const r = calculate({ price: 10_000_000, prepay: 3_000_000, markup: 30, months: 12 });
r.monthly; // 758333
r.total;   // 12100000
```

## Note

Results are for information only and are not an offer or a contract. The calculator does not assess whether a transaction complies with Sharia.

Questions: info@amanatpay.uz · Licence: [MIT](LICENSE)
