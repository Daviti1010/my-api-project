import express from "express";
import axios from "axios";

const app = express();
const port = 3000;


app.use(express.static("public"));

app.get("/", async (req, res) => {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?blacklistFlags=religious");
    const result = response.data;
    try { 
        if (result.type == 'single') {
            res.render("index.ejs", {
                joke: result.joke,
                delivery: null,
            });
        } else if (result.type == 'twopart') {
            res.render("index.ejs", {
                setup: result.setup,
                delivery: result.delivery,
            });
        };

    } catch (error) {
        console.log(error.response.data);
        res.status(500).send("Error fetching joke");
    }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

