import "../../styles/global.css";

function PopUp({ message, onClose, onCloseLabel, onConfirm, onConfirmLabel }) {
    return (
        <>
            <div className="popup-overlay flex-container center">
                <div className="popup flex-container vertical gap-20">
                    <p className="text-align-left">{message}</p>
                    <div className="flex-container vertical-flex-end gap-10">
                        {/* Close button */}
                        {onClose && onCloseLabel && (
                            <button onClick={onClose}>
                                {onCloseLabel}
                            </button>
                        )}

                        {/* Confirm button */}
                        {onConfirm && onConfirmLabel && (
                            <button onClick={onConfirm}>
                                {onConfirmLabel}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default PopUp