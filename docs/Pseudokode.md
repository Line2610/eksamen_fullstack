FUNKTION opretForestilling(filmId, salId, starttidspunkt, pris)

    Hvis film ikke findes
        Send fejlkode 404 "Film ikke fundet"

    Hvis sal ikke findes
        Send fejlkode 404 "Sal ikke fundet"

    Hvis starttidspunkt er i fortiden
        Send fejlkode 400 "Starttidspunkt skal være i fremtiden"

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

    Returner besked "Forestillingen er slettet"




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

    Hvis film ikke findes
        Send fejlkode 404 "Film ikke fundet"

    Hvis genre ikke findes
        Send fejlkode 404 "Genre ikke fundet"

    Hvis relationen mellem film og genre ikke findes
        Send fejlkode 404 "Film-genren blev ikke fundet"

    Slet relationen mellem film og genre

    Returner den slettede film-genre relation




