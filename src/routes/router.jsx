import { createBrowserRouter } from "react-router-dom";
import { Upload } from "../components/Upload/Upload";
import Contact from "../pages/Contact/Contact";
import Home from "../pages/Home/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/contact",
        element: <Contact />
    },
    {
        path: "/upload",
        element: <Upload />
    }
])

export default router;