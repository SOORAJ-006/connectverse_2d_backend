import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from 'http'

import handleError from "./http/middleware/errorHandler.middleware";
import connectDB from "./http/config/connectDG.config";

//route
import router from "./http/routes/index.routes";

//wss
import { initWebSocket } from "./wss/socketServer";


dotenv.config();
const app = express();
connectDB();

export const server = http.createServer(app)

initWebSocket(server)

app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000", // your frontend origin
  credentials: true
}));
app.use("/api/v1", router);


// centralized error handling
app.use(handleError);

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`server running on http://localhost:${port}`);
});
