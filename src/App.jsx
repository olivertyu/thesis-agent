import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import UploadPage from "./pages/UploadPage.jsx";
import VerifyPage from "./pages/VerifyPage.jsx";
import CompaniesList from "./components/company/CompaniesList.jsx";
import CompanyInformation from "./components/company/CompanyInformation.jsx";
import Results from "./pages/Results.jsx";

function App() {

    return (
        <Routes>

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/upload"
                element={<UploadPage />}
            />

            <Route
                path="/verify"
                element={<VerifyPage />}
            />

            <Route
                path="/results"
                element={<Results />}
            />

            <Route
                path="/companies"
                element={<CompaniesList />}
            />

            <Route
                path="/company/:name"
                element={<CompanyInformation/>}
            />

        </Routes>
    );
}

export default App;