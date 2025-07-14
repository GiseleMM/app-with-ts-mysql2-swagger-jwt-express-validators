import { dbconnection } from "../db/conexion";

export interface IUser {
    id?: number,
    username: string,//UNIQUE
    password_hash: string,
    create_at?: any
}
/*
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
*/


export async function createUser(iuser: IUser) {
    const [result] = await dbconnection.query("INSERT INTO users (username,password_hash) VALUES (?,?);", [iuser.username, iuser.password_hash]);
   return result;
}
export async function listUsers() {
        const [result] = await dbconnection.query("SELECT * FROM users");
    return result;
}

export async function listOneUser(username: string) {
     const [result] = await dbconnection.query("SELECT * FROM users WHERE username=? ;", [username]);
    return result;
}


export async function deleteUser(id: number) {
    const [result] = await dbconnection.query("DELETE FROM users WHERE id=? ;", [id]);
    return result;
}