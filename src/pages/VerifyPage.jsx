import "../styles/global.css";
import { useNavigate } from "react-router-dom";
// import { loadFromStorage } from "../utils/storage.js";
import VerifyCompanyList from "../components/verify/VerifyCompanyNameList.jsx";
import {useState} from "react";
import FilePopUp from "../components/common/FilePopUp.jsx";
import { useLocation } from "react-router-dom";



function VerifyPage() {
    const navigate = useNavigate();
    // const [records, setRecords] = useState(loadFromStorage("records") || []);
    const location = useLocation();
    const [records, setRecords] = useState(
        location.state?.records || []
    );
    const [viewFile, setViewFile] = useState(null);

    console.log("LOADED RECORDS:", records);

    return (
        <div className="fill-wh flex-container vertical gap-30">
            <h2 style={{ textAlign:"left" }}>Verify Company Names</h2>
            <VerifyCompanyList
                records={records}
                setRecords={setRecords}
            />

            <div className="flex-container vertical-flex-end">
                <button
                    onClick={() =>
                        navigate("/results", {
                            state: { records }
                        })
                    }
                >
                    Continue
                </button>
            </div>

            {viewFile && (

                <FilePopUp
                    content={viewFile}
                    onClose={() => setViewFile(null)}
                />

            )}
        </div>
    );
}

export default VerifyPage;