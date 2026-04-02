import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Detail } from "./pages/Detail";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
      <Route path="/" element={<Home />} />
      <Route path="/people/:uid" element={<Detail type="people" />} />
      <Route path="/planets/:uid" element={<Detail type="planets" />} />
      <Route path="/vehicles/:uid" element={<Detail type="vehicles" />} />
    </Route>
  )
);