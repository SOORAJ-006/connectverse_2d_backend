"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = void 0;
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const http_1 = __importDefault(require("http"));
const errorHandler_middleware_1 = __importDefault(require("./http/middleware/errorHandler.middleware"));
const connectDG_config_1 = __importDefault(require("./http/config/connectDG.config"));
//route
const index_routes_1 = __importDefault(require("./http/routes/index.routes"));
//wss
const socketServer_1 = require("./wss/socketServer");
dotenv_1.default.config();
const app = (0, express_1.default)();
(0, connectDG_config_1.default)();
exports.server = http_1.default.createServer(app);
(0, socketServer_1.initWebSocket)(exports.server);
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: "http://localhost:3000", // your frontend origin
    credentials: true
}));
app.use("/api/v1", index_routes_1.default);
// centralized error handling
app.use(errorHandler_middleware_1.default);
const port = process.env.PORT || 3000;
exports.server.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});
