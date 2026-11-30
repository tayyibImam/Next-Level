import type { IncomingMessage, ServerResponse } from "http";
import productController from '../controllers/product.controller';

const routerHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;
  if (url === "/" && method === "GET") {
    // console.log("This is root route");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This is root route!" }));
  } 

  else if (url?.startsWith("/products")) {
    productController(req, res);
  } 
  
  else {
    // console.log("This route is not defined");
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end(JSON.stringify({ message: "This route is not defined!" }));
  }
};

export default routerHandler;
