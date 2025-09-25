import CustomPieChart from "../Chart/CustomPieChart";


const COLORS = ["#875CF5", "#FA2C37", "#FF6900"];
function FinanceOverview({ totalBalence, totalIncome, totalExpense }) {
    const BalenceData = [
        { name: "Total Balence", Amount: totalBalence },
        { name: "Total Income", Amount: totalExpense },
        { name: "Total Expense", Amount: totalIncome }
    ];
    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg ">Finantial Overview</h5>
            </div>

            <CustomPieChart
                data={BalenceData}
                label="Total Balence"
                totalAmount={`$${totalBalence}`}
                colors={COLORS}
                showTextAnchor
            />


           
        </div>

    );
}

export default FinanceOverview;