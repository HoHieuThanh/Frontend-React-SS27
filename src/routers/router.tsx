import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ListProduct from "../pages/ListProduct";
import Product from "../pages/Product";
import TaskList from "../pages/TaskList";
import TaskDetail from "../pages/TaskDetail";
import ProductList from "../pages/ProductList";
import NotFound from "../pages/NotFound";

const routes = createBrowserRouter([
    {path: "/", element: <Home/>},
    {path: "/about", element: <About/>},
    {path: "/contact", element: <Contact/>},
    {path: '/products', element: <ListProduct/>},
    {path: '/products/:id', element: <Product/>},
    {path: '/tasks', element: <TaskList/>},
    {path: 'tasks/:id', element: <TaskDetail/>},
    { path: "/products-list", element: <ProductList /> },
    {path: "*", element: <NotFound/>}
])

export default routes;