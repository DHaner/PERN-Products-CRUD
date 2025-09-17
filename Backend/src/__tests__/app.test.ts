import { connectDB } from "../app";
import db from "../config/db";

//Creamos un mock de la base de datos para evitar conexiones reales durante las pruebas
jest.mock('../config/db');

describe("connectDB" , () => {
    test("It should handle connection errors", async () => {
        //creamos un espia en el metodo authenticate para simular un error
        //esperamos a que se ejecute authenticate
        //mockRejectedValueOnce hace que la primera vez que se llame a este metodo, lance un error
        //Un segundo espia en console.error para verificar que se llama con el mensaje correcto
        jest.spyOn(db, 'authenticate')
            .mockRejectedValueOnce(new Error("Connection error"));
        const consoleSpy = jest.spyOn(console, 'error')

        await connectDB();

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('Error al conectar a la base de datos')
        );
    });
});