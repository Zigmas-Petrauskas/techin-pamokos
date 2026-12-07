# Pets Medicare

Gyvūnų vizitų registracijos ir valdymo sistema

## Projekto paskirtis

Sistema leidžia registruoti gyvūnų vizitus,
juos peržiūrėti, redaguoti, pašalinti, ieškoti,
rūšiuoti ir vertinti vizitų kokybę.

Administratorius gali valdyti ir patvirtinti
visų pacientų vizitus.

## Technologijos

### Backend

- Node.js
- Express
- PostgreSQL 16
- pg
- JWT
- Argon2
- AJV
- pnpm

### Frontend

- React
- JavaScript
- Vite
- Tailwind CSS 4
- React Router DOM
- Axios
- React Hook Form
- Zod
- Lucide React
- npm

### Infrastruktūra ir kūrimo įrankiai

- Docker
- Docker Compose
- pgAdmin Desktop
- Bruno
- ESLint
- Prettier
- Git
- GitHub

## Projekto struktūra

```text
pets-medicare/
├── .vscode/
├── back/
├── front/
├── .env.example
├── .gitattributes
├── .gitignore
├── .prettierignore
├── .prettierrc
├── docker-compose.yml
└── README.md
```

## Vartotojų rolės

| Funkcionalumas               | Pacientas | Administratorius |
| ---------------------------- | --------- | ---------------- |
| Registracija                 | Taip      | Ne               |
| Prisijungimas                | Taip      | Taip             |
| Savo vizitų peržiūra         | Taip      | –                |
| Visų vizitų peržiūra         | Ne        | Taip             |
| Vizitų registravimas         | Taip      | Ne               |
| Vizitų paieška ir rūšiavimas | Taip      | Taip             |
| Vizitų redagavimas           | Taip      | Taip             |
| Vizitų pašalinimas           | Taip      | Taip             |
| Vizitų patvirtinimas         | Ne        | Taip             |
| Vizitų kokybės vertinimas    | Taip      | Ne               |

Pacientas gali valdyti tik savo vizitus.
Administratorius gali valdyti visų pacientų vizitus.

## Projekto paleidimas

### 1. Duomenų bazė

Pagrindiniame projekto kataloge pagal `.env.example`
sukuriamas `.env` failas.

Paleidžiamas PostgreSQL konteineris:

```bash
docker compose up -d
```

### 2. Backend

`back` kataloge pagal `.env.development.example`
sukuriamas `.env.development` failas.

```bash
pnpm install
pnpm migrate
pnpm seed:admin
pnpm dev
```

### 3. Frontend

`front` kataloge pagal `.env.development.example`
sukuriamas `.env.development` failas.

```bash
npm install
npm run dev
```

## Sistemos adresai

| Paslauga    | Adresas                      |
| ----------- | ---------------------------- |
| Frontend    | http://localhost:5173        |
| Backend     | http://localhost:3000        |
| Backend API | http://localhost:3000/api/v1 |
| PostgreSQL  | localhost:5433               |

## Dokumentacija

- [Backend dokumentacija](back/README.md)
- [Frontend dokumentacija](front/README.md)

## Saugumas

- Slaptažodžiai maišomi naudojant Argon2.
- Autentifikacijai naudojamas JWT.
- JWT saugomas HttpOnly slapuke.
- Prieigos teisės tikrinamos Backend dalyje.
- Duomenys validuojami Frontend ir Backend dalyse.
- Aplinkos kintamųjų failai neįtraukiami į Git.

## Testavimas

Backend API testuojamas naudojant Bruno.

Frontend funkcionalumas testuojamas naršyklėje.

Vartotojo sąsaja pritaikyta mobiliųjų įrenginių,
planšečių ir kompiuterių ekranams.

## Autorius

Zigmas Petrauskas
