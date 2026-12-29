import cors from "cors";
import express from "express";
import errorhandler from "./errorhandling/Errorhandling.js";
import HTTPError from "./errorhandling/HTTPError.js";
import billetterRouter from "./routers/billetter.router.js";
import filmRouter from "./routers/film.router.js";
import filmGenrerRouter from "./routers/filmGenrer.router.js";
import forestillingerRouter from "./routers/forestillinger.router.js";
import genrerRouter from "./routers/genrer.router.js";
import kunderRouter from "./routers/kunder.router.js";
import saederRouter from "./routers/saeder.router.js";
import saleRouter from "./routers/sale.router.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(billetterRouter);
app.use(filmRouter);
app.use(filmGenrerRouter);
app.use(forestillingerRouter);
app.use(genrerRouter);
app.use(kunderRouter);
app.use(saederRouter);
app.use(saleRouter);

app.use(errorhandler);

app.listen(port, "0.0.0.0", () => {
  console.log(`Server lytter på port ${port}. Brug http://localhost:${port} lokalt eller backend-computerens IP-adresse fra andre enheder.`);
});

export default app;
