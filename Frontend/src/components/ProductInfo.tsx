/* eslint-disable react-refresh/only-export-components */
import { Form, Link, redirect, useFetcher, type ActionFunctionArgs } from "react-router-dom";
import type { Product } from "../types";
import { formatPrice } from "../utils";
import { deleteProduct } from "../services/ProductService";

interface ProductInfoProps {
    product: Product;
}

export async function productInfoAction({ params }: ActionFunctionArgs) {
    const { id } = params;
    if (id) {
        await deleteProduct(+id);
        return redirect("/");
    }
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const { id, name, price, availability } = product;
    const fetcher = useFetcher();

    return (
        <tr className="border-b " key={id}>
            <td className="p-3 text-lg text-slate-800">
                {name}
            </td>
            <td className="p-3 text-lg text-slate-800">
                {formatPrice(price)}
            </td>
            <td className="p-3 text-lg text-slate-800">
                <fetcher.Form method="POST" >
                    <button
                        className={`w-full p-1 rounded-md font-bold border border-slate-800 cursor-pointer
                            ${availability ? 'text-indigo-500' : 'text-red-500'} `}
                        name="id"
                        value={id}
                    >
                        {availability ? "Disponible" : "No Disponible"}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-slate-800 ">
                <div className="flex gap-5 justify-center">
                    <Link
                        to={`/products/${id}/edit`}
                        className="bg-indigo-600 px-3 py-1 text-white rounded-md font-bold cursor-pointer w-full text-center">
                        Edit
                    </Link>
                    <Form className="w-full" method="POST" action={`products/${id}/delete`}
                        onSubmit={(e) => {
                            if (!confirm("Are you sure you want to delete this product?")) {
                                e.preventDefault();
                            }
                        }}
                    >
                        <input className="bg-red-600 px-3 py-1 text-white rounded-md font-bold cursor-pointer w-full text-center"
                            type="submit" value="Delete" />
                    </Form>

                </div>
            </td>
        </tr>
    );
}

