import { NextFunction, Request, Response } from "express";
import { param, validationResult } from "express-validator";

export function handleInputErrors (req : Request, res : Response, next : NextFunction) {
    let errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json(errors);
    }
    next(); //Importante llamar a next para que continue con la ejecucion
}

//param() valida req.params
export function validateParamId() {
    return param('id')
        .isInt().withMessage('ID no valido')
        .notEmpty().withMessage('El id es obligatorio')
        .custom((value) => value > 0).withMessage('ID no valido');
}