import NavBar from "./components/NavBar";
import "./App.css";
import "./styles/media.css";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import ProductDetail from "./components/ProductDetail";
import { CartProvider } from "../../backend/context/cart.context";
import CheckOutPage from "./pages/CheckOutPage";
import CartPage from "./pages/CartPage";
import Favourites from "./components/Favourites";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import ProfilePage from "./pages/ProfilePage";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <CartProvider>
      <Router>
        <Main />
      </Router>
    </CartProvider>
  );
}
const Main = () => {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavBar /> <HomePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/products"
          element={
            <>
              <NavBar />
              <ProductPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/products/:id"
          element={
            <>
              <NavBar />
              <ProductDetail />
              <Footer />
            </>
          }
        />
        <Route
          path="/checkout"
          element={
            <>
              <CheckOutPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/cart"
          element={
            <>
              <NavBar />
              <CartPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/favourites"
          element={
            <>
              <NavBar />
              <Favourites />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <LoginPage />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <SignUpPage />
            </>
          }
        />
        <Route
          path="/profile"
          element={
            <>
              <NavBar />
              <ProfilePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/dashboard"
          element={
            <>
              <NavBar />
              <Dashboard />
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
};
export default App;
