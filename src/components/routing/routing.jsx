import Home from "../home/home"
import Blog from "../blog/blog"
import About from "../about/about"
import Notfound from "../notfound/notfound"
import { createBrowserRouter } from "react-router"
import Layout from "../layout/layout"
export const router = createBrowserRouter([
      {path:'',element:<Layout/>,children:[
            {path:'*',element:<Notfound/>},
         {index:true,element:<Home/>},
          {path:'home',element:<Home/>},
          {path:'blog',element:<Blog/>},
          {path:'about',element:<About/>},
          
      ]},
     
])