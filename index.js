import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded( { extended: true } ));

app.get("/", async(req, res)=>{

    try{
        const response = await axios.get("https://v2.jokeapi.dev/joke/Any");
        if(response.data.type === "single"){

            res.render("index.ejs", {
            joke: response.data.joke,
            category: response.data.category
            });

        } else {

            res.render("index.ejs", {
            setup: response.data.setup,
            delivery: response.data.delivery,
            category: response.data.category
            });

        }
        
    }catch(error){
        if (error.response) {
      // Server responded with a status outside 2xx
      console.error("Response error:", error.response.data);
        } else if (error.request) {
        // Request was made but no response received
        console.error("No response received:", error.request);
        } else {
        // Something else went wrong while setting up the request
        console.error("Error setting up request:", error.message);
        }

        res.status(500).send("Something went wrong, please try again later.");
    }        
});
app.listen(port, ()=>{
    console.log(`The server is running on port ${port}.`);
});
