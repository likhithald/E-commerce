import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";

import {
  getCart,
  replaceCart,
  setCartBackend,
} from "./api/cart";

/**
 * VERY IMPORTANT:
 * JWT is used ONLY to know if user is logged in.
 * We DO NOT decode username from it.
 */
function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  return { loggedIn: true };
}

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [cartLoaded, setCartLoaded] = useState(false);

  // Restore user on refresh
  useEffect(() => {
    const savedUser = getUserFromToken();
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  // Load cart when user becomes available
  useEffect(() => {
    if (!user) return;

    const guestCart = JSON.parse(
      localStorage.getItem("guest_cart") || "[]"
    );

    if (guestCart.length > 0) {
      replaceCart(guestCart).then(() => {
        localStorage.removeItem("guest_cart");
        getCart().then((data) => {
          setCart(data);
          setCartLoaded(true);
        });
      });
    } else {
      getCart().then((data) => {
        setCart(data);
        setCartLoaded(true);
      });
    }
  }, [user]);

  // Persist cart
  useEffect(() => {
    if (!cartLoaded) return;

    if (!user) {
      localStorage.setItem("guest_cart", JSON.stringify(cart));
    } else {
      setCartBackend(cart);
    }
  }, [cart, user, cartLoaded]);

  // Cart actions
  function addToCart(product) {
    const found = cart.find(
      (item) => item.product.id === product.id
    );

    if (found) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  }

  function increaseQuantity(productId) {
    setCart(
      cart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(productId) {
    setCart(
      cart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    setCart([]);
    setCartLoaded(false);
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Navbar
        cartCount={totalItems}
        user={user}
        setUser={logout}
      />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />

        <Route
          path="/product/:id"
          element={<ProductDetail addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          }
        />

        <Route
          path="/checkout"
          element={<Checkout cart={cart} />}
        />

        <Route path="/payment" element={<Payment />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<OrderHistory />} />

        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
      </Routes>
    </>
  );
}

export default App;
