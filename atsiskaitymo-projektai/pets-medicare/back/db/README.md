# Duomenų bazės migracijos

## Paskirtis

Duomenų bazės migracijos skirtos automatizuotam PostgreSQL duomenų bazės struktūros kūrimui ir atnaujinimui.

Migracijos leidžia atkurti vienodą duomenų bazės struktūrą skirtingose kūrimo aplinkose.

## Katalogų ir failų paskirtis

| Katalogas arba failas | Paskirtis                                 |
| --------------------- | ----------------------------------------- |
| `migrations/`         | SQL migracijų failai                      |
| `seeds/`              | Pradinių duomenų sukūrimo failai          |
| `migrate.js`          | Automatinis migracijų vykdymo mechanizmas |
| `README.md`           | Duomenų bazės dokumentacija               |

## Migracijų sąrašas

| Numeris | Failas                        | Paskirtis                        |
| ------- | ----------------------------- | -------------------------------- |
| 001     | `001_create_users.sql`        | Vartotojų lentelės sukūrimas     |
| 002     | `002_create_appointments.sql` | Gyvūnų vizitų lentelės sukūrimas |

## Pradinių duomenų failai (Seeds)

| Failas                | Paskirtis                                     |
| --------------------- | --------------------------------------------- |
| `001_create_admin.js` | Pradinės administratoriaus paskyros sukūrimas |

## Migracijų vykdymo principas

1. Prisijungiama prie PostgreSQL duomenų bazės.
2. Patikrinama migracijų istorijos lentelė `schema_migrations`.
3. Nuskaitomi ir surikiuojami migracijų failai.
4. Vykdomos tik anksčiau neįvykdytos migracijos.
5. Sėkmingai įvykdytos migracijos registruojamos istorijos lentelėje.
6. Įvykus klaidai, nepavykusios migracijos transakcija atšaukiama.

## Migracijų paleidimas

Sukonfigūravus migracijų mechanizmą, BACK terminale vykdoma komanda:

`pnpm migrate`

## Migracijų kūrimo taisyklės

- Migracijos numeruojamos didėjančia tvarka: 001, 002, 003 ir t. t.
- Failų pavadinimai rašomi anglų kalba.
- SQL komentarai rašomi lietuvių kalba.
- Įvykdytos migracijos nekeičiamos.
- Duomenų bazės struktūros pakeitimams kuriamos naujos migracijos.
- Migracijos saugomos GitHub repozitorijoje.
- Slaptažodžiai migracijų failuose nesaugomi.

## Dokumentacijos būsena

Migracijų infrastruktūra projektuojama. Dokumentacija papildoma įgyvendinant ir patikrinant kiekvieną migraciją.
