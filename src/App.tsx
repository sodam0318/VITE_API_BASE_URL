import { BrowserRouter, Route, Routes } from "react-router-dom";

import Header from "./components/Header.tsx";
import SearchPage from "./pages/SearchPage.tsx";
import RankingPage from "./pages/RankingPage.tsx";
import CompanyDetailPage from "./pages/CompanyDetailPage.tsx";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/ranking" element={<RankingPage />} />
        <Route
          path="/company/:company_id"
          element={<CompanyDetailPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;