/* eslint-disable react-refresh/only-export-components */
import { Form, Link, redirect, useActionData, useLoaderData, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router-dom";
import type { DraftProduct, Product } from "../types";
import { getProductById, updateProduct } from "../services/ProductService";
import ErrorMessage from "../components/ErrorMessage";
import { toBoolean } from "../utils";
import FormProduct from "../components/FormProduct";

export async function editProductLoader({ params }: LoaderFunctionArgs) {
  const { id } = params;
  if (id) {
    const product = await getProductById(+id);
    if (!product) {
      return redirect("/");
    }
    return product;
  }
  return null;
}

export async function editProductAction({ request, params }: ActionFunctionArgs) {
  const formData = Object.fromEntries(await request.formData());
  const id = params.id;
  if (!id) {
    return redirect("/");
  }
  const newProduct: DraftProduct = {
    name: formData.name as string,
    price: Number(formData.price),
    availability: toBoolean(formData.availability as string)
  }

  if (Object.values(newProduct).includes('')) {
    const error = "All fields are required"
    return error;
  }

  await updateProduct(+id, newProduct);
  return redirect("/");
}

const availabilityOptions = [
  { name: 'Disponible', value: true },
  { name: 'No Disponible', value: false }
]
export default function EditProduct() {
  const product = useLoaderData() as Product;
  const error = useActionData() as string;
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-700">Edit Product</h1>
        <Link to="/" className="bg-slate-700 text-white px-3 py-2 rounded-md font-bold">
          Back to Products
        </Link>
      </div>

      {error && <ErrorMessage> {error} </ErrorMessage>}
      <Form
        className="mt-10 text-slate-800"
        method="POST"
      >
        <FormProduct product={product} />

        <div className="mb-4">
          <label
            htmlFor="availability"
          >Disponibilidad:</label>
          <select
            id="availability"
            className="mt-2 block w-full p-3 bg-gray-50"
            name="availability"
            defaultValue={product?.availability.toString()}
          >
            {availabilityOptions.map(option => (
              <option
                key={option.name}
                value={option.value.toString()}
              >
                {option.name}
              </option>
            ))}
          </select>
        </div>

        <input
          type="submit"
          className="mt-5 w-full bg-slate-700 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Editar Producto"
        />
      </Form>
    </>
  )
}
