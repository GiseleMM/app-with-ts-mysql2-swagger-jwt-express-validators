import { dbconnection } from "../db/conexion";

export interface IUser {
    id?: number,
    username: string,//UNIQUE
    password_hash: string,
    create_at?: any
}


export async function createUser(iuser: IUser) {
    const [result] = await dbconnection.query("INSERT INTO users (username,password_hash) VALUES (?,?);", [iuser.username, iuser.password_hash]);
   return result;
}
export async function listUsers() {
        const [result] = await dbconnection.query("SELECT * FROM users");
    return result;
}

export async function listOneUser(username: string):Promise<IUser|null> {
     const [result] = await dbconnection.query("SELECT * FROM users WHERE username=? ;", [username]);
    // return result;
    return result[0]? result[0]:null;
}

export async function listOneUserId(id: string) :Promise<IUser|null>{
     const [result] = await dbconnection.query("SELECT * FROM users WHERE id=? ;", [id]);
   return result[0]?result[0] : null;
}


export async function deleteUser(id: number) {
    const [result] = await dbconnection.query("DELETE FROM users WHERE id=? ;", [id]);
    return result;
}