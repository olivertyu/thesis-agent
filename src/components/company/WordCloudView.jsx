import "../../styles/global.css";

function WordCloudView({
    wordclouds
}) {

    return (
        <div className="flex-container vertical gap-30">

            {Object.entries(wordclouds).map(([category, image], idx) => (

                <div
                    key={idx}
                    className="wordcloud-container flex-container vertical gap-10"
                >

                    <h3>{category}</h3>

                    {image ? (
                        <img
                            src={`data:image/png;base64,${image}`}
                            alt={category}
                            className="wordcloud-image"
                        />
                    ) : (
                        <p>No data available.</p>
                    )}

                </div>

            ))}

        </div>
    );
}

export default WordCloudView;