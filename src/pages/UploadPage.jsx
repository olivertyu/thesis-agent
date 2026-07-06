import "../styles/global.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Dropzone from "../components/upload/Dropzone.jsx";
import FileList from "../components/upload/FileList.jsx";
import FilePopUp from "../components/common/FilePopUp.jsx";
import PopUp from "../components/common/PopUp.jsx";
import { uploadReports } from "../services/api.js";
import { saveToStorage } from "../utils/storage.js";

function UploadPage() {

    const navigate = useNavigate();
    const [files, setFiles] = useState([]);
    const [viewFile, setViewFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [popup, setPopup] = useState({
        show: false,
        message: ""
    });

    function addFiles(newFiles) {

        const valid = Array.from(newFiles).filter(
            (file) =>
                file.type === "application/pdf" ||
                file.name.toLowerCase().endsWith(".pdf")
        );

        setFiles((prev) => [...prev, ...valid]);
    }

    async function processFiles() {

        try {
            setLoading(true);
            const response = await uploadReports(files);
            console.log(response);
            const records = response.results || response.records || response.data || [];
            console.log("im here too");
            navigate("/verify", {
                state: { records }
            });
            // saveToStorage("records", records);
            console.log("im here");
            // navigate("/verify");
        } catch (err) {

            setPopup({
                show: true,
                message: "Failed to process reports."
            });

        } finally {

            setLoading(false);
        }
    }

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
                    Upload Technical Reports
                </h2>
            </div>

            <Dropzone
                files={files}
                onDropFiles={addFiles}
                onUploadClick={() => {
                    document.getElementById("fileInput").click();
                }}
            >

                <input
                    type="file"
                    multiple
                    id="fileInput"
                    accept="application/pdf"
                    style={{ display: "none" }}
                    onChange={(e) => addFiles(e.target.files)}
                />

                {files.length > 0 && (

                    <>
                        <FileList
                            files={files}
                            onView={(file) => setViewFile(file)}
                            onRemove={(idx) => {
                                setFiles(
                                    files.filter((_, i) => i !== idx)
                                );
                            }}
                        />

                        <div className="flex-container">

                            <button
                                className="btn-hollow"
                                onClick={() => {
                                    document.getElementById("fileInput").click();
                                }}
                            >
                                Upload More Reports
                            </button>

                        </div>
                    </>

                )}

            </Dropzone>

            <div className="flex-container vertical-flex-end">

                <button
                    disabled={files.length === 0 || loading}
                    className={`${files.length === 0 ? "disabled" : ""}`}
                    onClick={processFiles}
                >
                    {loading
                        ? "Processing..."
                        : "Start Process"}
                </button>

            </div>

            {viewFile && (

                <FilePopUp
                    content={viewFile}
                    onClose={() => setViewFile(null)}
                />

            )}

            {popup.show && (

                <PopUp
                    message={popup.message}
                    onClose={() => setPopup({
                        show: false,
                        message: ""
                    })}
                    onCloseLabel="Okay"
                />

            )}

        </div>
    );
}

export default UploadPage;