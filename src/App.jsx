import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../src/layout/Layout";
import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import About from "./pages/about/About";
import ContactUs from "./pages/contactUs/ContactUs";
import WishList from "./pages/wishList/WishList";
import Cart from "./pages/cart/Cart";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "wishlist",
        element: <WishList />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "productdetails",
        element: <ProductDetails />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <div className="p-3">
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
