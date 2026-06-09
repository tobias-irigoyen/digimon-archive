import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
//import { DigimonsProvider } from "./contexts/SampleContext";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Digimons from './pages/Digimons';
import NotFound from './pages/404';
import Header from './components/Header';




const Layout = ({ children }: { children: React.ReactNode }) => {
  const isDigimonsPage = location.pathname === "/digimons";

  return (
    <div className={isDigimonsPage ? "bg-[var(--light-blue)]" : ""}>
      <Header />
      {children}
    </div>
  );
};

function App() {
  return (
    //DigimonsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/digimonss" element={<Layout><Digimons /></Layout>} />
          <Route path="/digimons" element={<Layout><Digimons /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    //</DigimonsProvider>
  )
}

export default App
