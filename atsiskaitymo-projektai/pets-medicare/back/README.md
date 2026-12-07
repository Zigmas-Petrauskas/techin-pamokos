# Pets Medicare – Backend

## Technologijos

- Node.js
- Express
- PostgreSQL 16
- pg
- JWT
- Argon2
- AJV
- AJV Formats
- AJV Errors
- Cookie Parser
- CORS
- Dotenv
- pnpm

## Kodo kokybė

- ESLint
- Prettier
- Prettier Plugin Embed
- Prettier Plugin SQL
- Nodemon

## Katalogų struktūra

```text
back/
├── app/
│   ├── application/
│   │   └── services/
│   ├── core/
│   │   └── validation/
│   ├── infrastructure/
│   │   └── database/
│   │       └── repositories/
│   └── presentation/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       └── schemas/
├── db/
│   ├── migrations/
│   ├── seeds/
│   └── migrate.js
├── app.js
├── server.js
├── package.json
└── README.md
```

## Duomenų bazė

Naudojama PostgreSQL 16 duomenų bazė,
paleidžiama naudojant Docker.

### Konfigūracija

- Duomenų bazė: `pets_medicare`
- Portas: `5433`
- Laiko juosta: `Europe/Vilnius`
- Administravimas: pgAdmin Desktop

### Migracijos

| Failas                      | Paskirtis         |
| --------------------------- | ----------------- |
| 001_create_users.sql        | Vartotojų lentelė |
| 002_create_appointments.sql | Vizitų lentelė    |

Įvykdytos migracijos registruojamos `schema_migrations`
lentelėje. Migracijos vykdomos naudojant transakcijas.

### Pradiniai duomenys

`db/seeds/adminSeed.js` – administratoriaus paskyros
sukūrimas.

## Aplinkos konfigūracija

Pagal `.env.development.example` sukuriamas
`.env.development` failas.

Jame nurodomi duomenų bazės prisijungimo duomenys,
administratoriaus paskyros duomenys ir JWT nustatymai.

## Projekto paleidimas

Docker paleidžiamas pagrindiniame projekto kataloge:

```bash
docker compose up -d
```

Toliau komandos vykdomos `back` kataloge.

### Priklausomybių diegimas

```bash
pnpm install
```

### Duomenų bazės migracijos

```bash
pnpm migrate
```

### Administratoriaus paskyros sukūrimas

```bash
pnpm seed:admin
```

### Serverio paleidimas kūrimo aplinkoje

```bash
pnpm dev
```

### Serverio paleidimas be Nodemon

```bash
pnpm start
```

Serverio adresas: `http://localhost:3000`

API adresas: `http://localhost:3000/api/v1`

## Autentifikacija ir autorizacija

- Slaptažodžiai saugomi naudojant Argon2 maišą.
- Autentifikacijai naudojamas JWT.
- JWT saugomas HttpOnly slapuke.
- Užklausų duomenys validuojami naudojant AJV.
- Klaidos apdorojamos centralizuotai.

### Vartotojų rolės

- `user` – registruotas pacientas.
- `admin` – administratorius.

Pacientas gali kurti, peržiūrėti, redaguoti,
pašalinti ir įvertinti savo vizitus.

Administratorius gali peržiūrėti, redaguoti,
patvirtinti ir pašalinti visų pacientų vizitus.

## API maršrutai

### Autentifikacija

| Metodas | Maršrutas             | Paskirtis                        |
| ------- | --------------------- | -------------------------------- |
| POST    | /api/v1/auth/register | Registracija                     |
| POST    | /api/v1/auth/login    | Prisijungimas                    |
| POST    | /api/v1/auth/logout   | Atsijungimas                     |
| GET     | /api/v1/auth/me       | Prisijungusio vartotojo duomenys |

### Vizitai

| Metodas | Maršrutas                        | Paskirtis            |
| ------- | -------------------------------- | -------------------- |
| GET     | /api/v1/appointments             | Vizitų sąrašas       |
| POST    | /api/v1/appointments             | Vizito sukūrimas     |
| PUT     | /api/v1/appointments/:id         | Vizito redagavimas   |
| DELETE  | /api/v1/appointments/:id         | Vizito pašalinimas   |
| PATCH   | /api/v1/appointments/:id/approve | Vizito patvirtinimas |
| PATCH   | /api/v1/appointments/:id/rating  | Vizito įvertinimas   |

### Paieška ir rūšiavimas

- `search` – paieška pagal gyvūno arba savininko vardą.
- `sortBy` – `petName`, `ownerName`, `visitDate`.
- `sortOrder` – `asc` arba `desc`.

## Kodo tikrinimas ir formatavimas

```bash
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
```
