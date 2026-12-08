import express from "express";
import router from './routes/api.routes.js';
import {notFoundHandler, finalErrorHandler} from './middleware/error.middleware.js';

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended : true}));

app.use("/api", router);

app.use(notFoundHandler);

app.use(finalErrorHandler);

app.listen(3000, () => {
    console.log("Server started on http://localhost:3000/");
});