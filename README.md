# Algeria wilayas and communes (2026)

The **69 wilayas** and **1,541 communes** of Algeria, in Arabic and French, as JSON and CSV. Up to date with Law 26-06 of 4 April 2026, which created 11 new wilayas.

[العربية](#العربية) · [Français](#français)

Made for order forms, delivery prices and address fields. Each commune also keeps its wilaya in the previous 58-wilaya division, because some couriers and older systems may still use it.

## Files

| File | Rows | Use it for |
|---|---|---|
| [`data/wilayas.json`](data/wilayas.json) · [`.csv`](data/wilayas.csv) | 69 | A list of wilayas |
| [`data/communes.json`](data/communes.json) · [`.csv`](data/communes.csv) | 1,541 | Communes, each linked to its wilaya |

The CSV files open correctly in Excel, Arabic included.

## Use it

No install needed:

```js
const base = 'https://cdn.jsdelivr.net/gh/rehab-Group/algeria-wilayas@1/data/'
const communes = await fetch(base + 'communes.json').then((r) => r.json())

communes.filter((c) => c.wilaya_code === 68) // the communes of Bou Saâda
```

[`examples/order-form.html`](examples/order-form.html) is a complete form in Arabic: choose a wilaya and the list of communes follows.

## Fields

**Wilaya**

| Field | Example | Meaning |
|---|---|---|
| `code` | `68` | Official number, 1 to 69 |
| `name_ar`, `name_fr` | `بوسعادة`, `Bou Saâda` | Name |
| `created` | `2026` | `2019` or `2026`; `null` for the first 48 |
| `former_wilaya_code` | `28` | The wilaya it was split from |
| `communes` | `23` | Number of communes |

**Commune**

| Field | Example | Meaning |
|---|---|---|
| `code` | `"6810"` | Official commune code, or `null` (see Sources) |
| `wilaya_code` | `68` | Its wilaya today |
| `wilaya_code_58` | `28` | Its wilaya in the previous 58-wilaya division |
| `name_ar`, `name_fr` | `الهامل`, `El Hamel` | Name |

## The 11 new wilayas

| Code | French | Arabic | Split from |
|---|---|---|---|
| 59 | Aflou | أفلو | Laghouat |
| 60 | Barika | بريكة | Batna |
| 61 | El Kantara | القنطرة | Biskra |
| 62 | Bir El Ater | بئر العاتر | Tébessa |
| 63 | El Aricha | العريشة | Tlemcen |
| 64 | Ksar Chellala | قصر الشلالة | Tiaret |
| 65 | Aïn Ouessara | عين وسارة | Djelfa |
| 66 | Messaad | مسعد | Djelfa |
| 67 | Ksar El Boukhari | قصر البخاري | Médéa |
| 68 | Bou Saâda | بوسعادة | M'Sila |
| 69 | El Abiodh Sidi Cheikh | الأبيض سيدي الشيخ | El Bayadh |

## Sources

- **404 communes, with official codes:** the *Journal officiel*, [n° 58 of 12 August 2026](https://www.joradp.dz/FTP/JO-FRANCAIS/2026/F2026058.pdf), in its French and Arabic editions. These are the 11 new wilayas and the 10 they were split from.
- **The other 1,137 communes:** names from [islam-re/Algeria-wilayas](https://github.com/islam-re/Algeria-wilayas) (MIT), compared with [Wikidata](https://www.wikidata.org/) (CC0), which also gives most of the French accents. The journal marks these wilayas "no change" and does not reprint their codes, so `code` is `null`.
- **Numbers and names of wilayas 59 to 69:** [n° 40 of 3 June 2026](https://www.joradp.dz/FTP/jo-francais/2026/F2026040.pdf). **Totals:** Law 26-06, [n° 25 of 5 April 2026](https://www.joradp.dz/FTP/jo-francais/2026/F2026025.pdf).

Corrections to the official Arabic text:

| Code | Written here |
|---|---|
| `0727` | برج بن عزوز |
| `1334` | سيدي العبدلي |
| `1702` | المجبارة |

A final ى is also written ي in words such as سيدي and بني.

This is an independent compilation, not an official publication. Spellings vary in Algeria. If you find a mistake, please open an issue with the commune and a source.

<h2 dir="rtl">العربية</h2>

<div dir="rtl">

قائمة ولايات الجزائر الـ69 وبلدياتها الـ1541، بالعربية والفرنسية، بصيغتي JSON وCSV. محدّثة حسب القانون 26-06 المؤرخ في 4 أبريل 2026 الذي أنشأ 11 ولاية جديدة. مجانية لأي مشروع: نماذج الطلب، أسعار التوصيل، العناوين.

كل بلدية تحمل أيضًا رقم ولايتها في التقسيم السابق (58 ولاية)، لأن بعض شركات التوصيل قد تكون ما زالت تعمل به.

[قائمة الولايات مع شرح للتجار](https://rehab-shops.com/docs/algeria-wilayas-list)

</div>

## Français

Les 69 wilayas et les 1 541 communes d'Algérie, en arabe et en français, en JSON et CSV. À jour de la loi 26-06 du 4 avril 2026, qui crée 11 nouvelles wilayas. Libre pour tout projet : formulaires de commande, tarifs de livraison, adresses.

Chaque commune garde aussi le numéro de sa wilaya dans l'ancien découpage à 58 wilayas, que certains transporteurs peuvent encore utiliser.

[La liste des wilayas expliquée aux vendeurs](https://rehab-shops.com/fr/docs/algeria-wilayas-list)

## Licence

[MIT](LICENSE). Third-party credits are in [NOTICE.md](NOTICE.md).

Maintained by [Rehab Shops](https://rehab-shops.com/en), an Algerian platform to create an online store with cash on delivery.
