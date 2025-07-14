enum EDreamType{
    "Lúcido"=1,"Pesadilla","Abstracto","Feliz"
}
interface Dream{
    id?:number,//PK
    user_id?:number,//FK
    title:string,
    content:string,
    dream_type:EDreamType,
    danger_level:number//0 a 100
created_at?:any//o date
    //      id INT AUTO_INCREMENT PRIMARY KEY,
    // user_id INT NOT NULL,
    // title VARCHAR(100) NOT NULL,
    // content TEXT NOT NULL,
    // dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
    // danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
    // created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    // FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
}