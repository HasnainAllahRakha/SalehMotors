import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "./layout/Layout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Your route pages (add them as needed)
import Home from "./pages/Home";
import CarsPage from "./pages/Cars";
import ServicePage from "./pages/Service";
import CarDetails from "./pages/CarDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Main />
      </>
    ),
    children: [
      { path: "", element: <Home /> },
      { path: "cars", element: <CarsPage /> },
      { path: "services", element: <ServicePage /> },
      { path: "cardetails", element: <CarDetails /> },
    ],
  },
]);

function App() {
  const savedLang = localStorage.getItem("i18nextLng") || "en";
  const dir = savedLang === "ar" ? "rtl" : "ltr";
  document.documentElement.setAttribute("dir", dir);
  return <RouterProvider router={router} />;
}

export default App;
