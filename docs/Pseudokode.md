# Pseudokode for services

## Frontendens services

### `api.jsx`

Frontendens services sender deres forespørgsler til backendens adresse på `http://localhost:3000`.

Når et svar kommer tilbage:

- Hvis forespørgslen fejlede, laves en fejl med backendens fejlbesked eller en standardbesked.
- Hvis backend svarer med status 204, returneres der ingen data.
- Ellers returneres svaret som JSON.

### `billetService.jsx`

- `hentAlleBilletter` henter alle billetter fra backend.
- `opretBillet` sender oplysninger om en billet til backend og opretter den.
- `koebBilletMedNyKunde` sender oplysninger om en ny kunde og billetkøbet til backend.
- `hentBilletterByForestillingId` henter billetterne til en bestemt forestilling.

### `filmService.jsx`

- `hentAlleFilm` henter alle film.
- `hentAlleFilmMedGenrer` henter film, genrer og forbindelserne mellem dem. Derefter tilføjer den genrenavnene til hver film.
- `hentFilmById` henter én film ud fra dens id.
- `opretFilm` sender oplysninger til backend for at oprette en film.
- `opdaterFilm` sender ændringer til backend for en bestemt film.
- `sletFilm` beder backend om at slette en bestemt film.

### `forestillingService.jsx`

- `hentAlleForestillinger` henter alle forestillinger fra backend.

### `genreService.jsx`

- `hentAlleGenrer` henter alle genrer.
- `hentAlleFilmGenrer` henter forbindelserne mellem film og genrer.
- `tilfoejGenreTilFilm` sender en genre til backend for at knytte den til en bestemt film.

### `kundeService.jsx`

- `hentAlleKunder` henter alle kunder fra backend.

### `saedeService.jsx`

- `hentAlleSaeder` henter alle sæder fra backend.
- `hentSaederBySalId` henter sæderne i en bestemt sal.

### `saleService.jsx`

- `hentAlleSale` henter alle biografsale fra backend.

## Backendens services

FUNKTION opretForestilling(filmId, salId, starttidspunkt, pris)

    Hvis film ikke findes
        Send fejlkode 404 "Film ikke fundet"

    Hvis sal ikke findes
        Send fejlkode 404 "Sal ikke fundet"

    Hvis starttidspunkt er i fortiden
        Send fejlkode 400 "Starttidspunkt skal være i fremtiden"

    Hvis starttidspunkt er før filmens premiere
        Send fejlkode 400 "Forestillingen kan ikke ligge før filmens premiere"

    Hvis der findes en forestilling i samme sal,
    hvor starttidspunkt overlapper med en eksisterende forestillings varighed
        Send fejlkode 409 "Salen er optaget i det tidsrum"

    Opret forestilling

    Returner den oprettede forestilling

FUNKTION sletForestilling(forestillingId)

    Hvis forestilling ikke findes
        Send fejlkode 404 "Forestilling ikke fundet"

    Hvis der findes solgte billetter til forestillingen
        Send fejlkode 409 "Forestillingen har solgte billetter"

    Slet forestilling

    Returner den slettede forestilling


FUNKTION sletFilm(filmId)

    Hvis film ikke findes
        Send fejlkode 404 "Film ikke fundet"

    Hvis der findes forestillinger med filmen
        Send fejlkode 409 "Filmen kan ikke slettes, da der er forestillinger med den"

    Slet filmens genrer
    Slet film

    Returner den slettede film


FUNKTION koebBillet(forestillingId, saedeId, kundeId)

    Hvis forestilling ikke findes
        Send fejlkode 404 "Forestilling ikke fundet"

    Hvis sæde ikke findes
        Send fejlkode 404 "Sæde ikke fundet"

    Hvis kunde ikke findes
        Send fejlkode 404 "Kunde ikke fundet"

    Hvis forestilling er startet eller afsluttet
        Send fejlkode 400 "Forestillingen er startet eller afsluttet"

    Hvis sædet ikke tilhører den sal,
    som forestillingen foregår i
        Send fejlkode 400 "Sædet tilhører ikke salen"

    Hvis sædet allerede er solgt til forestillingen
        Send fejlkode 409 "Sædet er allerede solgt"

    Hvis kunden allerede har 8 billetter til forestillingen
        Send fejlkode 409 "Kunden må højst købe 8 billetter"


    Hvis samme sæde forsøges købt samtidig fra to frontends
        Kontrollér i backenden om sædet allerede er solgt

        Hvis sædet allerede er solgt
            Afbryd transaktionen
            Send fejlkode 409 "Sædet er allerede solgt"

    Opret billet

    Hvis oprettelsen lykkes
        Gem database-transaktionen

    Hvis oprettelsen fejler
        Rul database-transaktionen tilbage

    Returner den oprettede billet

FUNKTION tilfoejGenreTilFilm(filmId, genreId)

    Hvis film ikke findes
        Send fejlkode 404 "Film ikke fundet"

    Hvis genre ikke findes
        Send fejlkode 404 "Genre ikke fundet"

    Hvis filmen allerede har genren
        Send fejlkode 409 "Filmen har allerede denne genre"

    Opret relation mellem film og genre

    Returner den oprettede film-genre relation

FUNKTION removeGenreFromFilm(filmId, genreId)

    Hvis relationen mellem film og genre ikke findes
        Send fejlkode 404 "Film-genren blev ikke fundet"

    Slet relationen mellem film og genre

    Returner den slettede film-genre relation