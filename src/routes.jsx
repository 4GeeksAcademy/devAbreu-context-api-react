// Import necessary components and functions from react-router-dom.

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import Contacts from "./components/Contacts";
import AddContact from "./components/AddContact";
import Contact from "./components/Contact";


export const router = createBrowserRouter(
  createRoutesFromElements(

    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >

      <Route path="/" element={<Home />} />
      <Route path="/contacts" element={<Contacts />} />

      <Route path="/add-contact" element={<AddContact />} />
      <Route path="/contact/:contactId" element={<Contact />} />
    </Route>
  )
);