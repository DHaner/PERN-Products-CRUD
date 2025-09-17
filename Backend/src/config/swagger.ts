import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.2",
        tags: [{ name: "Products", description: "Products endpoints" }],
        info: {
            title: "Products API",
            version: "1.0.0",
            description: "A simple Express Products API",
        }
    },
    apis: ["./src/router.ts"]
}
const swaggerSpec = swaggerJSDoc(options);

export const swaggerUiOptions: SwaggerUiOptions = {
    customSiteTitle: "Productos API"
}

export default swaggerSpec;