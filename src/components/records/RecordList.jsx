import "../../styles/global.css";

import RecordCard from "./RecordCard.jsx";

function RecordList({
    companies,
    onSelect
}) {

    return (
        <div className="record-list">

            {companies.map((company, index) => (

                <RecordCard
                    key={index}
                    company={company.company}
                    totalReports={company.totalReports}
                    onClick={() => onSelect(company)}
                />

            ))}

        </div>
    );
}

export default RecordList;