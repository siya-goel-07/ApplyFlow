import React from "react";
import ReactDOM from 'react-dom/client';
import App from './App.jsx'
import {createBrowserRouter , createRoutesFromElements , Route , RouterProvider} from 'react-router-dom';

import Home from "./components/Home/Home.jsx";
import Layout from "./components/Layout/Layout.jsx";
import Jobs from './components/Jobs/Jobs.jsx'
import JobDetails from "./components/JobDetails/JobDetails.jsx";
import { ApplicationProvider } from "./components/Context/ApplicationContext.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route  path = '/' element={<Layout/>}>
        <Route path='' element={<Home/>}/>
        <Route path='jobs' element={<Jobs/>}/>
        <Route path='jobs/:id' element={<JobDetails/>}/>
        <Route path='dashboard' element={<Dashboard/>}/>

    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApplicationProvider>
    <RouterProvider router={router}/>
    </ApplicationProvider>
  </React.StrictMode>
)