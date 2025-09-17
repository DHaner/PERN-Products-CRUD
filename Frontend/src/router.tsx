import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Products, { productsAction, productsLoader } from "./views/Products";
import NewProduct, { newProductAction } from "./views/NewProduct";
import EditProduct, { editProductAction, editProductLoader } from "./views/EditProduct";
import { productInfoAction } from "./components/ProductInfo";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
        {
            index: true,
            element: <Products />,
            loader : productsLoader,
            action: productsAction
        },
        {
            path: "products/new",
            element: <NewProduct />,
            action : newProductAction
        },
        {
            path: "products/:id/edit",
            element: <EditProduct />,
            loader: editProductLoader,
            action: editProductAction
        },
        {
          path: "products/:id/delete",
          action: productInfoAction,
        }
    ]
  }
]);

export default router;