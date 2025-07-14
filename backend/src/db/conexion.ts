import { createPool } from "mysql2/promise";
import { configDB } from "../config/confing";
// create  connection pool
export const dbconnection = createPool({ host: configDB.host, user: configDB.username, password: configDB.password,database:configDB.database })
/*
  host: 'localhost',
        user: 'root',
        password: 'your_password',
        database: 'your_database',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
 */