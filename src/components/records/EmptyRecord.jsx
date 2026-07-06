import "../../styles/global.css";

import { useNavigate } from "react-router-dom";

function EmptyRecord() {

    const navigate = useNavigate();

    return (
        <div className="fill-wh flex-container center vertical gap-50">

            <h1>
                You don’t have any records yet.
            </h1>

            <button
                className="btn-large"
                onClick={() => navigate("/upload")}
            >
                Upload Technical Reports
            </button>

        </div>
    );
}

export default EmptyRecord;