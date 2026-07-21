import "./HistoryTable.css";

function HistoryTable({ history }) {

    if (!history || history.length === 0) return null;

    return (

        <div className="history">

            <h2>🕒 Recent Searches</h2>

            <table>

                <thead>

                    <tr>

                        <th>City</th>

                        <th>Temperature</th>

                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

                    {history.map((item, index) => (

                        <tr key={index}>

                            <td>
                             {item.city ||
                              item.location ||
                              item.city_name ||
                              item.name ||
                              "Unknown City"}
                            </td>

                            <td>{item.temperature}°C</td>

                            <td>{item.date || "Today"}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default HistoryTable;