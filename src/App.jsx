
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Layout from './UI/Layout';
import Home from './Pages/Home';
import Career from './Pages/Career';
import Services from './Pages/Services'
import Ecart from './Pages/Ecart'
import Support from './Pages/Support'
import Enquiry from './Pages/Enquiry'
import Register from './Pages/Register';
function App() {
const router = createBrowserRouter([
  {
    path : '/',
    element : <Layout/>,
    children : [
      {
        path : '/',
        element : <Home/>
      },
      {
        path : 'services',
        element : <Services/>
      },
      {
        path : "ecart",
        element : <Ecart/>
      },
      {
        path : 'enquiry',
        element : <Enquiry/>
      },
    {
      path : 'career',
      element : <Career/>
    },
    {
      path : 'support',
      element : <Support/>
    }
    ,{
      path : 'register',
      element : <Register/>
    }

    ]
  }
])

  return (
  <>
  <RouterProvider router={router}/>
  </>
  )
}

export default App
