import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import routerHandler from './routes/route';
import config from "./config";



const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log("Request: ", req);
    // console.log("Response: ", req);
    // console.log(req.url);
    // console.log(req.method);
    routerHandler(req, res);
  },
);

server.listen(config.port, () => {
  console.log(`Hello vai! From port ${config.port}`);
});
