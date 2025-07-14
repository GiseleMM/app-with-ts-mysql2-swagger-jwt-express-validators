import { dbconnection } from "../db/conexion"

enum EDreamType {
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
    //      id INT AUTO_INCREMENT PRIMARY KEY,
    // user_id INT NOT NULL,
    // title VARCHAR(100) NOT NULL,
    // content TEXT NOT NULL,
    // dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
    // danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
    // created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    // FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
}
export async function createDream(idream: IDream) {
    const [result] = await dbconnection.query("INSERT INTO dreams (user_id,title,content,dream_type,danger_level) VALUES (?,?,?,?,?);",
        [idream.user_id,
        idream.title,
        idream.content,
        idream.dream_type,
        idream.danger_level])

    return result;
}
export async function listDreams()
{
      const [result] = await dbconnection.query("SELECT * FROM dreams");
      return result;
}

export async function listOneDream(id:number)
{
      const [result] = await dbconnection.query("SELECT * FROM dreams WHERE id=?",[id]);
      return result;
}


export async function deleteDream(id:number)
{
      const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
      return result;
}