import type { Product } from "../types"


interface FormProductProps {
    product?: Product
}
export default function FormProduct({ product } : FormProductProps) {
    return (
        <>
            <div className="mb-4">
                <label
                    htmlFor="name"
                >Product Name:</label>
                <input
                    id="name"
                    type="text"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    placeholder=" Name e.g. Monitor"
                    name="name"
                    defaultValue={product?.name}
                />
            </div>
            <div className="mb-4">
                <label
                    htmlFor="price"
                >Product Price:</label>
                <input
                    id="price"
                    type="number"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    placeholder=" Price. e.g. 200, 300"
                    name="price"
                    defaultValue={product?.price}
                />
            </div>

        </>
    )
}
