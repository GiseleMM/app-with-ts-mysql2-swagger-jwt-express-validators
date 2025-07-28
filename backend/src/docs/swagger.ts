import swaggerJSDoc, { OAS3Definition, OAS3Options } from "swagger-jsdoc";
const definition: OAS3Definition = {
    openapi: "3.0.0",
    info: {
        title: "App's documentation",
        version: "1.0.0"
    },
    servers: [
        { url: `http://localhost:${process.env.API_PORT}/api` }
    ],
    components: {
        securitySchemes: { bearerAuth: { type: "http", scheme: "bearer" } },
        schemas:
        {
            Dream: {
                type: "object",
                required: ["user_id", "title", "content", "dream_type"],
                properties: {
                    id: { type: "integer" },
                    user_id: { type: "integer" },
                    title: { type: "string" },
                    content: { type: "string" },
                    dream_type: { type: "integer" }
                }
            },
                User: {
                type: "object",
                required: ["username", "password"],
                properties: {
                    id: { type: "integer" },
                    username: { type: "string" },
                    password: { type: "string" },
                   
                }
            },

        }
    }
};
const options: OAS3Options = {
    swaggerDefinition: definition,
    apis: ["./src/routes/*.ts"]
}

export default swaggerJSDoc(options);