import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Works from "./pages/works/Works";
import AboutMe from "./pages/AboutMe";
import Contact from "./pages/Contact";
import BlackFriday from "./pages/works/BlackFriday";
import Resort from "./pages/works/Resort";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="works" element={<Works />} />
        <Route path="works/black-friday" element={<BlackFriday />} />
        <Route path="works/resort" element={<Resort />} />
        <Route path="about-me" element={<AboutMe />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
