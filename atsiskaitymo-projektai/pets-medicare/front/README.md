# Pets Medicare – Frontend

## Technologijos

- React
- JavaScript
- Vite
- Tailwind CSS 4
- React Router DOM
- Axios
- React Hook Form
- Zod
- Hookform Resolvers
- Lucide React
- npm

## Kodo kokybė

- ESLint
- Prettier

## Katalogų struktūra

```text
front/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── appointments/
│   │   ├── auth/
│   │   └── ui/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## Aplinkos konfigūracija

Pagal `.env.development.example` sukuriamas
`.env.development` failas.

```dotenv
VITE_API_URL=http://localhost:3000/api/v1
```

## Projekto paleidimas

Komandos vykdomos `front` kataloge.

### Priklausomybių diegimas

```bash
npm install
```

### Kūrimo serverio paleidimas

```bash
npm run dev
```

Frontend adresas: `http://localhost:5173`

Backend API adresas: `http://localhost:3000/api/v1`

## Pagrindinis funkcionalumas

### Autentifikacija

- Vartotojų registracija.
- Prisijungimas ir atsijungimas.
- Prisijungimo būsenos atkūrimas.
- Apsaugoti maršrutai.
- Vartotojų rolių atskyrimas.
- Formų validacija naudojant Zod.
- JWT autentifikacija naudojant HttpOnly slapuką.

### Paciento funkcionalumas

- Savo vizitų peržiūra.
- Naujų vizitų registravimas.
- Vizitų redagavimas ir pašalinimas.
- Vizitų paieška ir rūšiavimas.
- Vizito kokybės vertinimas nuo 1 iki 5 žvaigždučių.

### Administratoriaus funkcionalumas

- Visų pacientų vizitų peržiūra.
- Vizitų paieška ir rūšiavimas.
- Vizitų redagavimas.
- Vizitų patvirtinimas.
- Vizitų pašalinimas.

## Puslapių maršrutai

| Maršrutas     | Paskirtis       |
| ------------- | --------------- |
| /login        | Prisijungimas   |
| /register     | Registracija    |
| /appointments | Vizitų valdymas |

## Vartotojo sąsaja

- Mobile First dizainas.
- Bendri CSS dizaino kintamieji.
- Daugkartinio naudojimo UI komponentai.
- Rezervuotos validacijos pranešimų vietos.
- Automatinis sėkmės pranešimų paslėpimas.
- Vizito ištrynimo patvirtinimo modalas.
- Lietuviška vartotojo sąsaja.
- Maksimalus pagrindinio turinio plotis – 1024 px.

### Ekranų lūžio taškai

| Breakpoint | Plotis  |
| ---------- | ------- |
| xs         | 375 px  |
| md         | 768 px  |
| lg         | 1024 px |
| xl         | 1280 px |
| 2xl        | 1440 px |
| 3xl        | 1920 px |

## Kodo tikrinimas ir formatavimas

```bash
npm run lint
npm run lint:fix
npm run format
npm run format:check
```
