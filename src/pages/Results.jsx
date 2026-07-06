import "../styles/global.css";
import {useLocation, useNavigate} from "react-router-dom";
import CompaniesList from "../components/company/CompaniesList.jsx";
import CompanyInformation from "../components/company/CompanyInformation.jsx";
import {useState} from "react";


function Results() {
    const navigate = useNavigate();
    const [ selectedCompany, setSelectedCompany ] = useState(null);
    const location = useLocation();
    const records = location.state?.records || [];


    return (
        <div className="fill-wh flex-container vertical gap-30">
            <div className="flex-container horizontal gap-20 middle-horizontal">
                <button
                    className="btn-icon padding-10"
                    onClick={() => navigate("/")}
                >
                    <span className="material-symbols-outlined icon-32">
                        arrow_back
                    </span>
                </button>
                <h2>
                    Results
                </h2>
            </div>
            <div className="flex-container horizontal gap-30 fill-h overflow-hidden">
                <div className="results-sidebar scroll">
                    <CompaniesList
                        records={records}
                        onSelect={setSelectedCompany}
                        selectedCompany={selectedCompany}
                    />
                </div>
                <div className="fill-w fill-h results-main-container scroll">
                    <CompanyInformation
                        selectedCompany={selectedCompany}
                        records={records}
                    />
                </div>
            </div>
        </div>
    );
}

export default Results;