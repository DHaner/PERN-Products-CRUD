import { Request, Response } from "express";
import Product from "../models/product.model";

export async function getProductById(req: Request, res: Response) {

    const { id } = req.params;
    const product = await Product.findByPk(id, {
        attributes: { exclude: ['updatedAt', 'createdAt'] }
    });
    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ data: product });

}
export async function getProducts(req: Request, res: Response) {

    const products = await Product.findAll({
        order: [['createdAt', 'DESC']],
        attributes: { exclude: ['updatedAt', 'createdAt'] }
    });
    res.json({ data: products });

}

export async function createProduct(req: Request, res: Response) {

    const product = await Product.create(req.body);
    res.status(201).json({ data: product });

}

export async function updateProduct(req: Request, res: Response) {

    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    await product.update(req.body);
    await product.save();
    res.json({ data: product });

}

export async function updateAvailability(req: Request, res: Response) {

    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    product.availability = !product.dataValues.availability;
    await product.save();
    res.status(200).json({ data: product });

}

export async function deleteProduct(req: Request, res: Response) {

    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    await product.destroy();
    res.status(204).json({ message: `Producto eliminado con id ${id}` });

}