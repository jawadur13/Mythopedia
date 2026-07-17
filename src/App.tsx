import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ClassifiedArchive from "./components/ClassifiedArchive";
import { useKonamiCode, useTheme } from "./lib/hooks";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Categories from "./pages/Categories";
import ArticlePage from "./pages/ArticlePage";
import Timeline from "./pages/Timeline";
import Maps from "./pages/Maps";
import Scientists from "./pages/Scientists";
import SearchResults from "./pages/SearchResults";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  const { theme, toggle } = useTheme();
  const [archiveOpen, setArchiveOpen] = useState(false);
  useKonamiCode(() => setArchiveOpen(true));

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header theme={theme} onToggleTheme={toggle} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/article/:slug" element={<ArticlePage />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/maps" element={<Maps />} />
          <Route path="/scientists" element={<Scientists />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ClassifiedArchive open={archiveOpen} onClose={() => setArchiveOpen(false)} />
    </div>
  );
}
