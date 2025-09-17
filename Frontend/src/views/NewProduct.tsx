import { Form, Link, redirect, useActionData, type ActionFunctionArgs } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import type { DraftProduct } from "../types";
import FormProduct from "../components/FormProduct";

// eslint-disable-next-line react-refresh/only-export-components
export async function newProductAction({request} : ActionFunctionArgs) {
  const formData = Object.fromEntries(await request.formData());
  const newProduct : DraftProduct = 
  {
    name: formData.name as string,
    price: Number(formData.price),
    availability: true
  }

  if(Object.values(newProduct).includes('')) {
    const error = "All fields are required"
    return error;
  }
  await addProduct(newProduct);
  return redirect("/");
}

export default function NewProduct() {
  //Get error message from action
  //useActionData hook to access data returned from the action function
  const error = useActionData() as string; 
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-700">Create Product</h1>
        <Link to="/" className="bg-slate-700 text-white px-3 py-2 rounded-md font-bold">
          Back to Products
        </Link>
      </div>

      <Form
        className="mt-10"
        method="POST"
      >
        {error && <ErrorMessage> {error} </ErrorMessage>}
        <FormProduct />
        <input
          type="submit"
          className="mt-5 w-full bg-slate-700 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Registrar Producto"
        />
      </Form>
    </>
  )
}
