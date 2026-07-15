import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import Collection from "../pages/Collection/Collection";
import Account from "../pages/Account/Account";
import Wishlist from "../pages/Wishlist/Wishlist";
import Cart from "../pages/Cart/Cart";
import Discover from "../pages/Discover/Discover";
import ProductDetail from "../pages/ProductDetail/ProductDetail";
import Checkout from "../pages/Checkout/Checkout";
import TrackOrder from "../pages/TrackOrder/TrackOrder";
import RefundPolicy from "../pages/RefundPolicy/RefundPolicy";
import Terms from "../pages/Terms/Terms";
import NotFound from "../pages/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },

      // Shop + collections
      { path: "shop", element: <Collection /> },
      { path: "shop/:category", element: <Collection /> },
      { path: "clothing", element: <Collection /> },
      { path: "clothing/:category", element: <Collection /> },
      { path: "accessories", element: <Collection /> },
      { path: "accessories/:category", element: <Collection /> },

      // Product detail
      { path: "product/:slug", element: <ProductDetail /> },

      // Utility pages
      { path: "account", element: <Account /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "track-order", element: <TrackOrder /> },
      { path: "discover", element: <Discover /> },

      // Legal / policy
      { path: "refund-policy", element: <RefundPolicy /> },
      { path: "terms", element: <Terms /> },

      // Fallback
      { path: "*", element: <NotFound /> },
    ],
  },
]);
