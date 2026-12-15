Backend – Biograf API

1. Lokal opsætning og opstart

Forudsætninger

For at kunne udvikle på backenden lokalt skal følgende være installeret:

Node.js

npm

PostgreSQL

pgAdmin (til administration af databasen)

Git

Hent projektet og installer dependencies

Klon projektet fra GitHub.

Åbn terminalen og naviger ind i backend-mappen:

cd backend

Installer projektets dependencies:

npm install

Opsætning af database

Backenden bruger en PostgreSQL-database med navnet biograf.

For at få databasen til at fungere lokalt skal man:

Åbne PostgreSQL via pgAdmin.

Oprette en database med navnet biograf.

Køre projektets SQL-filer for at oprette tabeller og indsætte eventuelle startdata.

Kontrollere, at databasen er oprettet korrekt.

Opsætning af .env

Backenden bruger en .env-fil til at håndtere forbindelsen til databasen.

Opret en fil med navnet .env i backend-mappen med følgende indhold:

DB_HOST=localhost
DB_PORT=5432
DB_NAME=biograf
DB_USER=postgres
DB_PASSWORD=DIN_ADGANGSKODE

Erstat DIN_ADGANGSKODE med den adgangskode, der er valgt til den lokale PostgreSQL-bruger.

.env-filen indeholder lokale og personlige databaseoplysninger og må derfor ikke uploades til GitHub.

I stedet findes en .env.example, som indeholder de nødvendige variabler uden personlige adgangskoder. Denne fil kan bruges som udgangspunkt, når en ny udvikler skal opsætte projektet.

Start backenden

Når dependencies er installeret, databasen er oprettet, og .env-filen er konfigureret, kan backenden startes fra backend-mappen:

npm run dev

Backenden starter herefter lokalt og kan tilgås via den port, der er konfigureret i projektet.

2. Arkitektur og mappestruktur

Backenden er udviklet med Node.js og Express og bruger PostgreSQL som database.

Projektet er opbygget med en lagdelt arkitektur, hvor ansvaret er fordelt mellem forskellige mapper.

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

Ved funktioner, hvor der ikke er behov for særskilt forretningslogik, kan controlleren kommunikere direkte med repository.

Mappestruktur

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

Navngivning

Projektet følger disse navngivningsprincipper:

Mapper navngives med små bogstaver.

JavaScript-filer navngives med små bogstaver og punktum til at adskille filens funktion, eksempelvis film.repository.js.

Funktioner og variabler navngives med camelCase, eksempelvis getAllForestillinger.

Services navngives efter den handling, de udfører, eksempelvis opretForestilling.service.js.

Databasens tabeller navngives med små bogstaver og flertalsform, eksempelvis forestillinger og billetter.

3. Ressourceoversigt

API'et arbejder med følgende ressourcer:

Ressource

Beskrivelse

Film

Indeholder information om biografens film.

Genrer

Indeholder de forskellige filmgenrer.

Film_genrer

Forbinder film med deres tilhørende genrer.

Forestillinger

Indeholder biografens filmforestillinger med tidspunkt, sal og pris.

Sale

Indeholder biografens sale.

Sæder

Indeholder sæderne i de forskellige sale.

Kunder

Indeholder oplysninger om biografens kunder.

Billetter

Indeholder de købte billetter og deres tilknytning til kunder, forestillinger og sæder.

Relationer mellem ressourcer

Databasen indeholder følgende relationer:

En film kan have flere forestillinger.

En sal kan have flere forestillinger.

En sal indeholder flere sæder.

En forestilling kan have flere billetter.

En kunde kan købe flere billetter.

En film kan have flere genrer, og en genre kan tilhøre flere film. Dette håndteres gennem junction-tabellen film_genrer.

API'et anvender disse ressourcer til at håndtere biografens film, forestillinger, kunder og billetsalg.