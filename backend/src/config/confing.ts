export const configDB = {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_DATABASE || "dream_catcher",
    password: process.env.DB_PASSWORD || "",
    username: process.env.DB_USER || "root"
}
export const API_PORT = process.env.API_PORT || 8888;
export const JWT_SECRET = process.env.JWT_SECRET;