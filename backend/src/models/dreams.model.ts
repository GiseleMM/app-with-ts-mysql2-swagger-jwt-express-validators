import { dbconnection } from "../db/conexion"

export enum EDreamType {
    "Lúcido" = 1, "Pesadilla", "Abstracto", "Feliz"
}
export interface IDream {
    id?: number,//PK
    user_id?: number,//FK
    title: string,
    content: string,
    dream_type: EDreamType,
    danger_level: number//0 a 100
    created_at?: any//o date

}
/**
 * 
 * @param idream 
 * @returns insertId
 */
export async function createDream(idream: IDream) :Promise<number>{
    const [result] = await dbconnection.query("INSERT INTO dreams (user_id,title,content,dream_type,danger_level) VALUES (?,?,?,?,?);",
        [idream.user_id,
        idream.title,
        idream.content,
        idream.dream_type,
        idream.danger_level])

        console.log("Model---->>>" ,result["insertId"]);
    return result["insertId"];
}
/**
 * 
 * @returns IDream[] array de objetos Idream
 */
export async function listDreams():Promise<IDream[]>
{
      const [result] = await dbconnection.query("SELECT * FROM dreams");
      return result as IDream[];
}
/**
 * 
 * @param id 
 * @returns Idream object | null
 */
export async function listOneDream(id:number):Promise<IDream| null>
{
      const [result] = await dbconnection.query("SELECT * FROM dreams WHERE id=?",[id]);
      return result[0]?result[0]:null;
}


/**
 * 
 * @param id 
 * @returns affectedRows number
 */
export async function deleteDream(id:number):Promise<number>
{
      const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
      return result["affectedRows"];
}