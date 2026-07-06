import "../../styles/global.css";

function RecordCard({
    company,
    totalReports,
    onClick
}) {

    return (
        <div
            className="record-card flex-container vertical gap-10"
            onClick={onClick}
        >

            <h3>{company}</h3>

            <p>
                {totalReports} report(s)
            </p>

        </div>
    );
}

export default RecordCard;