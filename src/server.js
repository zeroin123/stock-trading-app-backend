import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./db/db.js";
import { routes } from "./routes/index.js";
import bodyParser from "body-parser";
import {APIKey} from './API.js'
import {tasks, scheduleTask} from './scheduled-tasks/index.js'

const app = express();
const PORT = 8080;

app.use(bodyParser.json());

tasks.forEach(task=>{
  scheduleTask(task.handler,task.frequency,app)
})

routes.forEach(route => {
  app[route.method](route.path, route.handler);
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is listening on port 8080");
  });
});
