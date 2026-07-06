import "../../styles/global.css";

function Dropzone({
    files,
    onDropFiles,
    onUploadClick,
    children
}) {

    return (
        <div
            className={`dropzone flex-1 flex-container vertical gap-30 ${files.length === 0 ? "center" : ""}`}
            onDrop={(e) => {
                e.preventDefault();
                onDropFiles(e.dataTransfer.files);
            }}
            onDragOver={(e) => e.preventDefault()}
        >

            {children}

            {files.length === 0 && (
                <div className="flex-container center vertical gap-30">

                    <h4>
                        drag files here or click the
                        <br />
                        “Upload reports” button
                    </h4>

                    <button
                        className="btn-hollow"
                        onClick={onUploadClick}
                    >
                        Upload Reports
                    </button>

                </div>
            )}

        </div>
    );
}

export default Dropzone;