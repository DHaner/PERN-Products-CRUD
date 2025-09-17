import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv"
import Product from "../models/product.model";

dotenv.config();

const db = new Sequelize(process.env.DATABASE_URL, {
    dialectOptions: {
        ssl: {
            require: true,
        }
    },
    models: [Product],
    logging: false // Desactivar logs de SQL (opcional)
})
export default db;