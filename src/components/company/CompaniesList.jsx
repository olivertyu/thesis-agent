import "../../styles/global.css";
// import {loadFromStorage} from "../../utils/storage.js";
import CompanyCard from "./CompanyCard.jsx";

function CompaniesList({ records, onSelect, selectedCompany }) {

    // const records = loadFromStorage("records") || [];
    const grouped = {};

    records.forEach((record) => {

        if (!grouped[record.company]) {

            grouped[record.company] = {
                company: record.company,
                totalReports: 0,
                softwareTools: []
            };
        }
        grouped[record.company].totalReports += 1;
        grouped[record.company].softwareTools.push(
            ...record.softwareTools
        );
    });

    const companies = Object.values(grouped).map((company) => ({
        ...company,
        softwareTools: [...new Set(company.softwareTools)]
    }));

    return (
        <div className="fill-wh flex-container vertical gap-30">
            <div className="company-list gap-5 flex-container vertical">
                {companies.map((company, idx) => {
                    const isActive = selectedCompany === company.company;
                    return (
                        <div
                            key={idx}
                            className={`company-card ${isActive ? "active" : ""} flex-container vertical gap-20`}
                            onClick={() => onSelect(company.company)}
                        >
                            <CompanyCard
                                company={company.company}
                                reports={company.totalReports}
                            />
                        </div>
                    )
                })}
            </div>
        </div>
    );
}

export default CompaniesList;