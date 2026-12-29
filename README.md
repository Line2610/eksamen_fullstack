### Oversigt

Gruppemedlemmer:

Line Madsen
Github: Line2610

Tamara Ujmajuridze
Github: Tamaraujma

# Projekttype

Biografens administrationssystem

# Projektets formål og anvendelse

Projektet er et administrationssystem, som bruges til biografens interne brug. Det hjælper biografens medarbejdere med at administrere film, genrer, sale, sæder, forestillinger, kunder og billetsalg. Systemet består af en frontend, en backend og en PostgreSQL-database, som tilsammen håndterer og opbevarer data.

Systemet er målrettet medarbejdere og fungerer ikke som en offentlig selvbetjening, hvor biografens gæster selv finder og booker billetter.

Standardprisen sættes, når en film oprettes. Ved billetkøb hentes prisen via den valgte forestilling og gemmes på hver billet, så solgte billetter beholder den pris, der gjaldt ved købet. Forestillinger har ikke deres egen pris.

Medarbejdere kan blandt andet bruge systemet til at:

- Administrere film og tilknytte genrer.
- Oprette og vedligeholde forestillinger med film, sal og starttidspunkt.
- Administrere biografens sale og sæder.
- Oprette og hente kundeoplysninger.
- Registrere og administrere billetsalg til forestillinger.
- Få et overblik over film, forestillinger, billetter, kunder og sale på dashboardet.

Nye kunder oprettes automatisk i forbindelse med et billetkøb. Systemet indeholder forretningsregler, der sikrer korrekt data: Et sæde kan ikke sælges flere gange til samme forestilling, en kunde kan højst købe otte billetter ad gangen, og forestillinger kan ikke overlappe i samme sal.

### Frontend

1. Opstart af frontend

For at kunne udvikle på frontenden lokalt skal følgende være installeret:

Node.js og npm

Efter installer pakker ved at åbne en terminal, og naviger ind i frontend-mappen ved at skrive: cd frontend og npm install.

Start backenden for at frontenden kan hente og sende data, skal backenden være startet.

Åbn en separat terminal, naviger ind i backend-mappen, og start serveren:

cd backend
npm run dev

Backenden skal køre, mens der udvikles på frontenden, da frontenden kommunikerer med backenden via API-endpoints.

Derefter start frontenden.

Åbn endnu en terminal, og naviger ind i frontend-mappen:

cd frontend

Start udviklingsserveren med:

npm run dev

Når udviklingsserveren er startet, vises en lokal URL i terminalen:

http://localhost:5173

Åbn URL'en i en browser for at tilgå frontenden.

Frontenden kommunikerer med backenden via HTTP-requests til backendens API-endpoints.

For at flere frontends kan dele data, skal én computer køre backend og PostgreSQL-databasen, og alle frontends skal pege på den backend. Start backend og database på denne computer, og sørg for, at firewall tillader forbindelser til port 3000 fra jeres betroede lokale netværk.

På backend-computeren bruges `http://localhost:3000`. Find computerens lokale IP-adresse (fx `192.168.1.10`), og på hver anden computer oprettes `frontend/.env` som en kopi af `frontend/.env.example`; sæt derefter `VITE_API_BASE_URL=http://192.168.1.10:3000` med den rigtige IP. `.env` er lokal og skal ikke committes. Genstart frontendens Vite-server efter ændringen.

Forestillingssiden henter automatisk listen igen hvert femte sekund, så forestillinger oprettet fra en anden frontend vises uden manuel genindlæsning, når alle klienter bruger samme backend.

Når både frontend og backend kører, kan der udvikles på frontenden. Ændringer i React-koden opdateres automatisk i browseren via Vites udviklingsserver.

Begge servere skal være startet i hver sin terminal under lokal udvikling.

2. Komponenter og mappestruktur

frontend/
│
├── public/
│ ├── favicon.svg
│ └── icons.svg
│
├── src/
│ ├── components/
│ │ ├── Sidebar.jsx
│ │
│ ├── pages/
│ │ ├── Dashboard.jsx
│ │ ├── Filmoversigt.jsx
│ │ ├── Forestillinger.jsx
│ │ ├── Billetter.jsx
│ │
│ ├── services/
│ │ ├── api.jsx
│ │ ├── billetService.jsx
│ │ ├── filmService.jsx
│ │ ├── forestillingService.jsx
│ │ ├── genreService.jsx
│ │ ├── kundeService.jsx
│ │ ├── saedeService.jsx
│ │ └── saleService.jsx
│ │
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js

3. Dokumentation

Projektets dokumentation findes i mappen docs, herunder E/R-diagram, pseudokode og API-dokumentation.

### Backend

1. Lokal opsætning og opstart

For at kunne udvikle på backenden lokalt skal følgende være installeret:

Node.js, npm, PostgreSQL, pgAdmin (til administration af databasen) og Git.

Så skal man hente projektet og installer pakker.

Start med at klone projektets GitHub repository. Åbn derefter terminalen i projektmappen, og naviger til backend-mappen med kommandoen: cd backend. npm install.

2. Opret databasen

Projektet bruger PostgreSQL som database.

Åbn pgAdmin, og opret forbindelse til jeres lokale PostgreSQL-server.

Højreklik på Databases, og vælg Create → Database.

Giv databasen navnet biograf, og gem.

Åbn den nye database, og brug Query Tool til at køre projektets SQL-filer fra mappen database:

- schema.sql
- seed.sql

Kontrollér under Schemas → public → Tables, at tabellerne er oprettet korrekt.

Hvis databasen allerede er oprettet med den tidligere struktur, skal du i stedet køre `database/migrations/20261229_add_film_standardpris.sql` én gang. Migrationen tilføjer standardpris pr. film og bevarer de priser, der allerede er gemt på solgte billetter.

Hvis oprettelse af forestillinger fejler med en duplicate key-fejl på `forestillinger_pkey`, skal du køre `database/migrations/20261229_sync_forestillinger_id_sequence.sql` én gang. Den synkroniserer forestillingernes id-sekvens med de eksisterende id'er uden at ændre forestillingerne.

3. Opsætning af .env

Backenden bruger en .env-fil til at håndtere forbindelsen til databasen.
Man opretter en fil med navnet .env i backend-mappen med følgende indhold:

DB_HOST=localhost
DB_PORT=5432
DB_NAME=biograf
DB_USER=postgres
DB_PASSWORD=DIN_ADGANGSKODE

Erstat DIN_ADGANGSKODE med den adgangskode du har lavet på PostgreSQL.

.env-filen indeholder lokale og personlige databaseoplysninger og må derfor ikke uploades til GitHub.
Derfor laver man en .env.example, som indeholder de nødvendige variabler uden personlige adgangskoder.
Denne fil kan bruges som udgangspunkt, når en ny udvikler skal opsætte projektet.

4. Start backenden

Når pakkerne er installeret, databasen er oprettet, og .env-filen er lavet,
kan backenden startes ved at skrive "npm run dev".
Backenden starter herefter lokalt og kan tilgås via porten 3000.

5. Arkitektur og mappestruktur

Backenden er udviklet med Node.js og Express og bruger PostgreSQL som database.

Projektet er opbygget i forskellige mapper, som hver har sit eget ansvar.

Arkitektur

Routers: Definerer API'ets endpoints og forbinder dem med de relevante controllere.

Controllers: Håndterer HTTP-forespørgsler og HTTP-svar fra klienten.

Services: Håndterer forretningslogik og validering af regler, som ikke alene kan håndteres af databasen.

Repositories: Håndterer kommunikation med PostgreSQL-databasen og udfører SQL-forespørgsler.

Errorhandling: Indeholder håndtering af HTTP-fejl og fejlmeddelelser.

Den overordnede dataflow er:

Frontend
↓
Routers
↓
Controllers
↓
Services
↓
Repositories
↓
PostgreSQL

Ved funktioner, hvor der ikke er behov for forretningsregler, kan controlleren kommunikere direkte med repository.

6. Mappestruktur

Projektets vigtigste mapper og filer er:

biograf/
│
├── api-test/
│ └── biograf/
│ ├── billetter/
│ │ ├── folder.yml
│ │ ├── Delete billet.yml
│ │ ├── Get all billetter.yml
│ │ └── Get single billet.yml
│ ├── film/
│ │ ├── folder.yml
│ │ ├── Create film.yml
│ │ ├── Delete film.yml
│ │ ├── Get all film.yml
│ │ └── Get single film.yml
│ ├── filmGenrer/
│ │ ├── folder.yml
│ │ ├── Add filmgenrer.yml
│ │ ├── Get all filmGenrer.yml
│ │ └── Get single filmGenrer.yml
│ ├── forestillinger/
│ │ ├── folder.yml
│ │ ├── Get all forestillinger.yml
│ │ └── Get single forestilling.yml
│ ├── genrer/
│ │ ├── folder.yml
│ │ ├── Get all genrer.yml
│ │ └── Get single genrer.yml
│ ├── kunder/
│ │ ├── folder.yml
│ │ ├── Get all kunder.yml
│ │ ├── Get single kunde.yml
│ │ └── Get single saede.yml
│ ├── saeder/
│ │ ├── folder.yml
│ │ ├── Get all saeder.yml
│ │ ├── Get saeder by sal id.yml
│ │ └── Get single saede.yml
│ ├── sale/
│ │ ├── folder.yml
│ │ ├── Get all sale.yml
│ │ └── Get single sal.yml
│ └── opencollection.yml
│
├── backend/
│ ├── controllers/
│ │ ├── billetter.controller.js
│ │ ├── film.controller.js
│ │ ├── filmGenrer.controller.js
│ │ ├── forestillinger.controller.js
│ │ ├── genrer.controller.js
│ │ ├── kunder.controller.js
│ │ ├── saeder.controller.js
│ │ └── sale.controller.js
│ ├── errorhandling/
│ │ ├── Errorhandling.js
│ │ └── HTTPError.js
│ ├── repositories/
│ │ ├── billetter.repository.js
│ │ ├── film.repository.js
│ │ ├── filmGenrer.repository.js
│ │ ├── forestillinger.repository.js
│ │ ├── genrer.repository.js
│ │ ├── kunder.repository.js
│ │ ├── saeder.repository.js
│ │ └── sale.repository.js
│ ├── routers/
│ │ ├── billetter.router.js
│ │ ├── film.router.js
│ │ ├── filmGenrer.router.js
│ │ ├── forestillinger.router.js
│ │ ├── genrer.router.js
│ │ ├── kunder.router.js
│ │ ├── saeder.router.js
│ │ └── sale.router.js
│ ├── services/
│ │ ├── filmGenrer.service.js
│ │ └── købBillet.service.js
│ ├── .env.example
│ ├── app.js
│ ├── db.js
│ ├── package.json
│ └── package-lock.json
│
├── database/
│ ├── migrations/
│ │ └── 20261229_add_film_standardpris.sql
│ ├── schema.sql
│ └── seed.sql
│
├── frontend/
│ ├── public/
│ ├── src/
│ ├── index.html
│ ├── .env.example
│ ├── package.json
│ ├── package-lock.json
│ ├── eslint.config.js
│ └── vite.config.js
│
├── docs/
│ ├── ER-diagram.webp
│ ├── Pseudokode.md
│ └── api-documentation.md
│
└── README.md

7. Navngivning

Projektet følger disse navngivningsprincipper:

Mapper navngives med små bogstaver.

JavaScript-filer navngives med små bogstaver og punktum til at adskille filens funktion, eksempelvis film.repository.js.

Funktioner og variabler navngives med camelCase, eksempelvis getAllForestillinger.

Services navngives efter deres funktion, eksempelvis købBillet.service.js og filmGenrer.service.js.

Databasens tabeller navngives med små bogstaver og flertalsform, eksempelvis forestillinger og billetter.

8. Ressourceoversigt

API'et arbejder med følgende ressourcer:

Film: Indeholder information om biografens film.

Genrer: Indeholder de forskellige filmgenrer.

Film_genrer: Forbinder film med deres tilhørende genrer.

Forestillinger: Indeholder biografens filmforestillinger med tidspunkt og sal.

Sale: Indeholder biografens sale.

Sæder: Indeholder sæderne i de forskellige sale.

Kunder: Indeholder oplysninger om biografens kunder.

Billetter: Indeholder de købte billetter og deres tilknytning til kunder, forestillinger og sæder.

9. Relationer mellem ressourcer

Databasen indeholder følgende relationer:

En film kan have flere forestillinger.

En sal kan have flere forestillinger.

En sal indeholder flere sæder.

En forestilling kan have flere billetter.

En kunde kan købe flere billetter.

En film kan have flere genrer, og en genre kan tilhøre flere film. Dette håndteres gennem junction-tabellen film_genrer.

API'et anvender disse ressourcer til at håndtere biografens film, forestillinger, kunder og billetsalg.

10. service funktioner

De særlige servicefunktioner indeholder applikationens forretningslogik og håndterer regler, som ikke alene kan håndteres af databasens constraints.

Pseudokode for servicefunktionerne findes i docs-mappen.

11. API beskrivelser

API'et giver adgang til projektets ressourcer via de HTTP-metoder, der er beskrevet nedenfor. Skrivefunktioner findes kun for de handlinger, som systemet bruger: oprettelse og sletning af film, tilknytning af genrer til film, billetkøb og sletning af billetter. Ved billetkøb oprettes kunden sammen med billetterne i samme transaktion.

Alle endpoints tilgås lokalt via `http://localhost:3000`.

### Forestillinger

| Method | Route                 | Beskrivelse                     |
| ------ | --------------------- | ------------------------------- |
| GET    | `/forestillinger`     | Henter alle forestillinger.     |
| GET    | `/forestillinger/:id` | Henter en bestemt forestilling. |

### Billetter

| Method | Route                                     | Beskrivelse                                                                        |
| ------ | ----------------------------------------- | ---------------------------------------------------------------------------------- |
| GET    | `/billetter`                              | Henter alle solgte billetter.                                                      |
| GET    | `/billetter/:id`                          | Henter en bestemt billet.                                                          |
| POST   | `/billetter/ny-kunde`                     | Opretter en kunde og køber billetter til filmens standardpris i samme transaktion. |
| DELETE | `/billetter/:id`                          | Sletter en billet.                                                                 |
| GET    | `/billetter/forestilling/:forestillingId` | Henter billetter til en bestemt forestilling.                                      |

### Film

| Method | Route       | Beskrivelse                                      |
| ------ | ----------- | ------------------------------------------------ |
| GET    | `/film`     | Henter alle film.                                |
| GET    | `/film/:id` | Henter en bestemt film.                          |
| POST   | `/film`     | Opretter en film med en standardpris pr. billet. |
| DELETE | `/film/:id` | Sletter en film.                                 |

### Film_genrer

| Method | Route                       | Beskrivelse                                    |
| ------ | --------------------------- | ---------------------------------------------- |
| GET    | `/film-genrer`              | Henter alle relationer mellem film og genrer.  |
| GET    | `/film-genrer/film/:filmId` | Henter alle genrer tilknyttet en bestemt film. |
| POST   | `/film-genrer/film/:filmId` | Tilføjer en genre til en bestemt film.         |

### Genrer

| Method | Route         | Beskrivelse              |
| ------ | ------------- | ------------------------ |
| GET    | `/genrer`     | Henter alle genrer.      |
| GET    | `/genrer/:id` | Henter en bestemt genre. |

### Kunder

| Method | Route         | Beskrivelse              |
| ------ | ------------- | ------------------------ |
| GET    | `/kunder`     | Henter alle kunder.      |
| GET    | `/kunder/:id` | Henter en bestemt kunde. |

Der findes ikke separate endpoints til oprettelse, ændring eller sletning af kunder. En ny kunde oprettes gennem `POST /billetter/ny-kunde`, når et billetkøb gennemføres.

### Sæder

| Method | Route                | Beskrivelse                         |
| ------ | -------------------- | ----------------------------------- |
| GET    | `/saeder`            | Henter alle sæder.                  |
| GET    | `/saeder/:id`        | Henter et bestemt sæde.             |
| GET    | `/saeder/sal/:salId` | Henter alle sæder i en bestemt sal. |

### Sale

| Method | Route       | Beskrivelse            |
| ------ | ----------- | ---------------------- |
| GET    | `/sale`     | Henter alle sale.      |
| GET    | `/sale/:id` | Henter en bestemt sal. |

### Database

Projektets SQL-filer findes i mappen database/.

schema.sql – indeholder oprettelsen af databasens tabeller og relationer, herunder filmens standardpris og billetprisen.

seed.sql – indeholder projektets testdata.

Databasens E/R-diagram findes i docs-mappen og viser tabeller, felter, datatyper, primærnøgler og fremmednøgler.
