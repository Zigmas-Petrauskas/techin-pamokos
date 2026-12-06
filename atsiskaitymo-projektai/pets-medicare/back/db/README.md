# Duomenų bazė

Naudojama PostgreSQL 16 duomenų bazė, paleidžiama
naudojant Docker.

## Katalogų struktūra

- `migrations/` – SQL migracijų failai.
- `seeds/` – pradinių duomenų failai.
- `migrate.js` – automatinis migracijų vykdymas.

## Migracijos

| Failas                      | Paskirtis         |
| --------------------------- | ----------------- |
| 001_create_users.sql        | Vartotojų lentelė |
| 002_create_appointments.sql | Vizitų lentelė    |

## Migracijų paleidimas

```bash
pnpm migrate
```

Įvykdytos migracijos registruojamos `schema_migrations`
lentelėje. Migracijos vykdomos naudojant transakcijas.

## Konfigūracija

- Duomenų bazė: `pets_medicare`
- Portas: `5433`
- Laiko juosta: `Europe/Vilnius`
- Administravimas: pgAdmin Desktop
