import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import HomeLayout from "./Layouts/HomeLayout";
import ProductCard from "./Components/ProductCard";
import Test from "./Pages/Test";

const router = createBrowserRouter([
  {
    element: <HomeLayout></HomeLayout>,
    children:[
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path:"/about",
        element:<About></About>
      },
      {
        path:"/productCard",
        element:<ProductCard></ProductCard>
      }
    ]
  }
])




function App() {
  return (
    <RouterProvider   router={router} />
    

  );
}

export default App;
