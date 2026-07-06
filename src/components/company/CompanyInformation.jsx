import "../../styles/global.css";
// import { loadFromStorage } from "../../utils/storage.js";
import WordCloudView from "./WordCloudView.jsx";
import { useParams } from "react-router-dom";

function CompanyInformation({ records, selectedCompany }) {
    const { name } = useParams();

    // const records = loadFromStorage("records") || [];

    const effectiveCompany = name ?? selectedCompany;

    const companyRecords = records.filter(
        (record) => record.company === effectiveCompany
    );

    if (companyRecords.length === 0) {

        return (
            <div className="fill-wh flex-container center">
                <h2>Select a company.</h2>
            </div>
        );
    }

    // Merge all company data
    const mergedCompany = companyRecords.reduce(
        (acc, record) => {

            acc.softwareTools.push(
                ...(record.softwareTools || [])
            );

            Object.entries(record.wordclouds || {}).forEach(
                ([key, value]) => {

                    if (!acc.wordclouds[key]) {
                        acc.wordclouds[key] = [];
                    }

                    if (value) {
                        acc.wordclouds[key].push(value);
                    }
                }
            );

            return acc;

        },
        {
            company: effectiveCompany,
            softwareTools: [],
            wordclouds: {
                "Tasks Done": [],
                "Accomplishments": [],
                "Challenges Faced": [],
                "Learning Growth": []
            }
        }
    );

    // Remove duplicates
    mergedCompany.softwareTools = [
        ...new Set(mergedCompany.softwareTools)
    ];

    // Final merged wordclouds
    const finalWordclouds = {};

    Object.entries(mergedCompany.wordclouds).forEach(
        ([key, images]) => {

            finalWordclouds[key] =
                images.find(
                    img => img && img.length > 0
                ) || "";
        }
    );

    return (
        <div className="fill-wh flex-container vertical gap-30">

            <div className="flex-container horizontal gap-10 wrap">

                {mergedCompany.softwareTools.map((tool, idx) => (

                    <div key={idx} className="tool-chip">
                        <p>{tool}</p>
                    </div>

                ))}

            </div>

            <WordCloudView
                wordclouds={finalWordclouds}
            />

        </div>
    );
}

export default CompanyInformation;