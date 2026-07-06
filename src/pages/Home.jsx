import "../styles/global.css";

import { useNavigate } from "react-router-dom";

import EmptyRecord from "../components/records/EmptyRecord.jsx";
import RecordList from "../components/records/RecordList.jsx";

import { loadFromStorage } from "../utils/storage.js";

function Home() {

    const navigate = useNavigate();

    const records = loadFromStorage("records");

    if (!records || records.length === 0) {
        return <EmptyRecord />;
    }

    const grouped = {};

    records.forEach((record) => {

        if (!grouped[record.company]) {

            grouped[record.company] = {
                company: record.company,
                totalReports: 0
            };
        }

        grouped[record.company].totalReports += 1;
    });

    const companies = Object.values(grouped);

    return (
        <div className="fill-wh flex-container vertical gap-30">

            <div className="flex-container horizontal middle-horizontal gap-20">

                <h1>Technical Report Records</h1>

                <button
                    className="btn-hollow"
                    onClick={() => navigate("/upload")}
                >
                    Upload More
                </button>

            </div>

            <RecordList
                companies={companies}
                onSelect={(company) => {
                    navigate(`/company/${company.company}`);
                }}
            />

        </div>
    );
}

export default Home;