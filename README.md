# Gjirafa Shop

Dyqan online me kozmetikë, parfume dhe mobilie, i ndërtuar me React dhe React Router.

[![Demo e Gjirafa Shop](docs/demo.gif)](docs/demo.mp4)

Kliko mbi demo për ta hapur [videon e plotë](docs/demo.mp4).

## Çka ka brenda

- Produkte të marra nga API-ja e [dummyjson.com](https://dummyjson.com)
- Kërkim i produkteve sipas emrit
- Faqe me detaje për secilin produkt
- Shportë që numëron produktet e shtuara
- Formë kontakti që të kthen në Home pasi ta dërgosh
- Faqe 404 për linqet që nuk ekzistojnë

## Si ta nisësh

```bash
npm install
npm run dev
```

Pastaj hape <http://localhost:5173>.

## Faqet

| Rruga | Faqja |
| --- | --- |
| `/` | Home, me produktet dhe kërkimin |
| `/products/:id` | Detajet e produktit |
| `/about` | Rreth projektit |
| `/contact` | Forma e kontaktit |
| `*` | 404 |

## Teknologjitë

React 18, React Router 6 dhe Vite 5.

## Pyetje që askush nuk i ka bërë

**A mund ta blej divanin?** Jo. Shporta vetëm numëron.

**Pse kushton 2499.99€?** Pyete dummyjson.

**Ku shkojnë ankesat nga forma e kontaktit?** Askund. Por të falënderojmë me emër.
