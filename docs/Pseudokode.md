
FUNKTION opretForestilling(filmId, salId, starttidspunkt, pris)

    Hvis film ikke findes
        send fejlkode 404 "Film ikke fundet"

    Hvis sal ikke findes
        send fejlkode 404 "Sal ikke fundet"

    Hvis starttidspunkt er før film.premiere
        send fejlkode 400 "Filmen har ikke haft premiere"

    Hvis der findes en forestilling i samme sal,
    hvor starttidspunkt overlapper med en eksisterende forestillings varighed
        send fejlkode 409 "Salen er optaget i det tidsrum"

    Opret forestilling

    Returner den oprettede forestilling



FUNKTION købBillet(forestillingId, saedeId, kundeId)

    Hvis forestilling ikke findes
        send fejlkode 404 "Forestilling ikke fundet"

    Hvis sæde ikke findes
        send fejlkode 404 "Sæde ikke fundet"

    Hvis kunde ikke findes
        send fejlkode 404 "Kunde ikke fundet"

    Hvis sædet ikke tilhører den sal,
    som forestillingen foregår i
        send fejlkode 400 "Sædet tilhører ikke salen"

    Hvis sædet allerede er solgt til forestillingen
        send fejlkode 409 "Sædet er allerede solgt"

    Hvis kunden allerede har 8 billetter til forestillingen
        send fejlkode 409 "Kunden må højst købe 8 billetter"

    Opret billet

    Returner den oprettede billet



FUNKTION sletForestilling(forestillingId)

    Hvis forestilling ikke findes
        send fejlkode 404 "Forestilling ikke fundet"

    Hvis der findes billetter til forestillingen
        send fejlkode 409 "Forestillingen har solgte billetter"

    Slet forestilling

    Returner besked "Forestillingen er slettet"