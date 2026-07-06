import {Tooltip} from "react-tooltip";
import "../../styles/global.css";

function FilePopUp({content, onClose}) {
    return (
        <>
            <div className="popup-overlay flex-container middle-vertical horizontal-flex-start gap-20">
                <div className="popup flex-container vertical gap-20 for-file-view">
                    <iframe
                        src={URL.createObjectURL(content)}
                        width="100%"
                        height="100%"
                        title="PDF Preview"
                    ></iframe>
                </div>
                <button data-tooltip-id="close-tip" data-tooltip-content="Close" data-tooltip-place="bottom" className="btn-icon close" onClick={onClose}>
                    <span className="material-symbols-outlined ">close</span>
                </button>
                <Tooltip id="close-tip" className="tool-tip" noArrow={true} />
            </div>
        </>
    )
}

export default FilePopUp