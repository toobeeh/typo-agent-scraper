import express from "express";
import cors from "cors";
import {searxngProxy} from "./imageAgentProxy";

const port = 3000;

// set CORS options
const corsConfig = {
    origin: "https://skribbl.io"
};

const main = async () => {

    console.log("Starting express server for API access");

    // init express app with cors and listen for requests on root
    const app = express();
    app.use(cors(corsConfig));
    app.get("/:query", async (request, response) => {

        // get query from url param and fetch images
        const query = request.params.query;
        try {

            const proxiedUrls = await searxngProxy(query);
            response.send(proxiedUrls);
        }
        catch (e) {
            response.status(500).send(e);
        }
    });

    // start listening
    app.listen(port);
}

main();
