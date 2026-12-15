Backend – Biograf API

1. Lokal opsætning og opstart

For at kunne udvikle på backenden lokalt skal følgende være installeret:

Node.js, npm, PostgreSQL, pgAdmin (til administration af databasen) og Git. 

Så skal man hente projektet og installer pakker.

Den ene stuterende kloner projektet fra GitHub, som den anden i gruppen har oprettet i repository.

Derefter åbner man terminalen og kommer ind i backend-mappen ved at skrive: cd backend.

Her skriver man følgende kommando:

npm install, som installerer de pakker, som projektet skal bruge.


2. Opret databasen

Projektet bruger PostgreSQL som database.

Åbn pgAdmin, og opret forbindelse til jeres lokale PostgreSQL-server.

Højreklik på Databases, og vælg Create → Database.

Giv databasen navnet biograf, og gem.

Åbn den nye database, og brug Query Tool til at køre projektets SQL-filer.

Kontrollér under Schemas → public → Tables, at tabellerne er oprettet korrekt.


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

Routes: Definerer API'ets endpoints og forbinder dem med de relevante controllere.

Controllers: Håndterer HTTP-forespørgsler og HTTP-svar fra klienten.

Services: Håndterer forretningslogik og validering af regler, som ikke alene kan håndteres af databasen.

Repositories: Håndterer kommunikation med PostgreSQL-databasen og udfører SQL-forespørgsler.

Errorhandling: Indeholder håndtering af HTTP-fejl og fejlmeddelelser.

DTOs: Bruges til at strukturere og forme data, der sendes mellem systemets lag.

Den overordnede dataflow er:

Frontend
   ↓
Routes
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

backend/
│
├── controllers/
├── dtos/
├── errorhandling/
├── repositories/
├── routes/
├── services/
│
├── .env
├── .env.example
├── app.js
├── db.js
├── package.json
└── package-lock.json

7. Navngivning

Projektet følger disse navngivningsprincipper:

Mapper navngives med små bogstaver.

JavaScript-filer navngives med små bogstaver og punktum til at adskille filens funktion, eksempelvis film.repository.js.

Funktioner og variabler navngives med camelCase, eksempelvis getAllForestillinger.

Services navngives efter den handling, de udfører, eksempelvis opretForestilling.service.js.

Databasens tabeller navngives med små bogstaver og flertalsform, eksempelvis forestillinger og billetter.



8. Ressourceoversigt

API'et arbejder med følgende ressourcer:


Film: Indeholder information om biografens film.

Genrer: Indeholder de forskellige filmgenrer.

Film_genrer: Forbinder film med deres tilhørende genrer.

Forestillinger: Indeholder biografens filmforestillinger med tidspunkt, sal og pris.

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


