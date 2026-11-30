import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import type { Iproduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  const urlParams = url?.split("/");
  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;
  console.log(id);

  if (url === "/products" && method === "GET") {
    // const products =

    const products = productService();
    try {
      sendResponse(res, true, 200, "Products retrived successfully", products);
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  } else if (method === "GET" && id !== null) {
    try {
      const products = productService();
      const product = products.find((p: Iproduct) => p.id === id);

      if (!product) {
        return sendResponse(res, false, 404, "Product not found!");
      }
      sendResponse(res, true, 200, "Products retrived successfully", products);
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  } else if (method === "POST" && url === "/products") {
    const body = await bodyParser(req);
    // console.log(body);

    const newProduct = {
      id: Date.now(),
      ...body,
    };

    // console.log(newProduct);
    const products = productService();
    products.push(newProduct);
    createProduct(products);

    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products Created successfully",
        // data: product,
        // data: body
        data: newProduct,
      }),
    );
  } else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService();
    const index = products.findIndex((p: Iproduct) => p.id === id);
    // console.log(index);

    if (index < 0) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Products Not Found!",
        }),
      );
    }

    // console.log(products[index])

    products[index] = { id: products[index].id, ...body };
    createProduct(products);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products Updated successfully",
        // data: product,
        // data: body
        data: products[index],
      }),
    );
  } else if (method == "DELETE" && id != null) {
    const products = productService();
    const index = products.findIndex((p: Iproduct) => p.id === id);
    // console.log(index);

    if (index < 0) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Products Not Found!",
        }),
      );
    }

    products.splice(index, 1);
    createProduct(products);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products Deleted successfully",
      }),
    );
  }
};

export default productController;
