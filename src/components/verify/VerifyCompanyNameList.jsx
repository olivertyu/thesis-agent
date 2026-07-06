import "../../styles/global.css";
import {saveToStorage} from "../../utils/storage.js";

function VerifyCompanyNameList({
                                   records,
                                   setRecords,
                               }) {

    function updateCompany(index, value) {
        const updated = [...records];
        updated[index].company = value;

        setRecords(updated);
        saveToStorage("records", updated);
    }

    return (
        <div className="flex-container flex-1 scroll">

            <ul className="fill-w">

                {records.map((record, idx) => (

                    <li
                        key={idx}
                        className="flex-container vertical gap-10 verify-list-padding">

                        <p>
                            <strong>File:</strong> {record.fileName}
                        </p>

                        <input
                            type="text"
                            value={record.company}
                            onChange={(e) => {
                                updateCompany(
                                    idx,
                                    e.target.value
                                );
                            }}
                        />

                    </li>

                ))}

            </ul>

        </div>
    );
}

export default VerifyCompanyNameList;