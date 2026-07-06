import { Tooltip } from "react-tooltip";

import "../../styles/global.css";

function FileList({
    files,
    onView,
    onRemove
}) {

    return (
        <div className="flex-container flex-1 scroll">

            <ul className="fill-w">

                {files.map((file, idx) => (

                    <li
                        key={idx}
                        className="flex-container horizontal middle-horizontal"
                    >

                        <div className="file-list-leftpadding flex-container fill-wh gap-10 middle-horizontal">

                            <span className="material-symbols-outlined icon-24">
                                draft
                            </span>

                            {file.name}

                        </div>

                        <div className="flex-container gap-5">

                            <button
                                data-tooltip-id="view-file-tip"
                                data-tooltip-content="View File"
                                className="btn-icon padding-5"
                                onClick={() => onView(file)}
                            >
                                <span className="material-symbols-outlined icon-24">
                                    visibility
                                </span>
                            </button>

                            <button
                                data-tooltip-id="remove-file-tip"
                                data-tooltip-content="Remove File"
                                className="btn-icon padding-5"
                                onClick={() => onRemove(idx)}
                            >
                                <span className="material-symbols-outlined icon-24">
                                    close_small
                                </span>
                            </button>

                            <Tooltip
                                id="view-file-tip"
                                className="tool-tip"
                                noArrow={true}
                            />

                            <Tooltip
                                id="remove-file-tip"
                                className="tool-tip"
                                noArrow={true}
                            />

                        </div>

                    </li>

                ))}

            </ul>

        </div>
    );
}

export default FileList;