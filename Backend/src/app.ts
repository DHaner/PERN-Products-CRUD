import db from './config/db'
import express from 'express'
import { router } from './router';
import colors from 'colors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec, { swaggerUiOptions } from './config/swagger';
import cors, { CorsOptions } from 'cors';
import morgan from 'morgan';

//Conectar a la base de datos
export async function connectDB() {
    try {
        await db.authenticate();
        db.sync();
    } catch (error) {
        console.error(colors.bgRed('Error al conectar a la base de datos'));
    }
}
connectDB();

//Instanciar express
const app = express()

// CORS
const corsOptions: CorsOptions = {
    // Reemplaza con el origen permitido
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', 
};
app.use(cors(corsOptions));

//Middlewares
app.use(express.json()); //Permitir recibir datos en formato JSON
app.use(morgan('tiny')); //Mostrar en consola las peticiones
app.use('/api/products', router); //Rutas

//Ruta de documentación
app.use('/api/docs', 
    swaggerUi.serve, 
    swaggerUi.setup(swaggerSpec, swaggerUiOptions)
);
export default app;