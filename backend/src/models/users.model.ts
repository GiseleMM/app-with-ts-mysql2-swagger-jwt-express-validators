
export interface IUser{
id?:number,
username:string,//UNIQUE
password_hash:string,
create_at?:any
}
/*
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
*/