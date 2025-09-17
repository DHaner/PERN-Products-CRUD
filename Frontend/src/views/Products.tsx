/* eslint-disable react-refresh/only-export-components */
import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom";
import { getProducts, updateProductAvailability } from "../services/ProductService";
import type { Product } from "../types";
import ProductInfo from "../components/ProductInfo";

export async function productsLoader() {
  const products = await getProducts();
  return products;
}

export async function productsAction({request} : ActionFunctionArgs) {
  const formData = Object.fromEntries(await request.formData());
  const id = formData.id;
  await updateProductAvailability(+id);
  return {};
}

export default function Products() {

  const products = useLoaderData<Product[]>();

  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-700">Products</h1>
        <Link to="/products/new" className="bg-slate-700 text-white px-3 py-2 rounded-md font-bold">
          New Product
        </Link>

      </div>

      <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-2">Producto</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Disponibilidad</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductInfo key={product.id} product={product} />
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="text-center mt-10 text-xl">No products found</p>
        )}
      </div>
    </>
  )
}
