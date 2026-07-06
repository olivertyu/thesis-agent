import "../../styles/global.css";

function CompanyCard({
                         company,
                         reports,
                     }) {

    return (
        <div className="flex-container vertical gap-20 horizontal center">
            <h4 className="fill-w text-align-left"><b>{company}</b></h4>
            <p className="nowrap" style={{ color: "#58757C" }}>{reports} report(s)</p>
        </div>
    );
}

export default CompanyCard;