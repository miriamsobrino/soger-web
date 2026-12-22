import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Works from "./pages/works/Works";
import AboutMe from "./pages/AboutMe";
import Contact from "./pages/Contact";
import BlackFriday from "./pages/works/BlackFriday";
import Resort from "./pages/works/Resort";
import Walk from "./pages/works/Walk";
import Barber from "./pages/works/Barber";
import Demogorgon from "./pages/works/Demogorgon";
import Beach from "./pages/works/Beach";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="works" element={<Works />} />
        <Route path="works/black-friday" element={<BlackFriday />} />
        <Route path="works/resort-day" element={<Resort />} />
        <Route path="works/barber" element={<Barber />} />
        <Route path="works/demogorgon" element={<Demogorgon />} />
        <Route path="works/a-walk-together" element={<Walk />} />
        <Route path="works/beach-mood" element={<Beach />} />
        <Route path="about-me" element={<AboutMe />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
