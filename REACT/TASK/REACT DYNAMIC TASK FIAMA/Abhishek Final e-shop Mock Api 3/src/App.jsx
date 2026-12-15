import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import AppRoutes from "./Routes/AppRoutes";
import { useDispatch } from "react-redux";
import { fetchProducts } from "./Redux/Features/ProductSlice";
import { fetchCategories } from "./Redux/Features/CategorySlice";

function Bootstrapper() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);
  return null;
}

export default function App() {
  return (
    <>
      <Bootstrapper />
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={2400}
        newestOnTop
        theme="light"
      />
    </>
  );
}
