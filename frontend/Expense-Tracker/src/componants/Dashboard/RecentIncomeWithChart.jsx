import { useEffect, useState } from "react";
import CustomPieChart from "../Chart/CustomPieChart";

function RecentIncomeWithChart({ data, totalIncome }) {
    
    const COLORS = ["#875CF5" , "#FA2C37" , "#FF6900" , "#4F39F6"]
    const [chartData , setChartData] = useState([]);
    const prepareChartData = () =>{
        const dataArr = data?.map((item) => ({
            name:item?.source,
            Amount:item?.amount,
        }) );   
        setChartData(dataArr);
    };

    useEffect(() =>{
        prepareChartData();
        return () => {}
    },[data]);
   return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg ">Last 30 Days Income</h5>
            </div>

            <CustomPieChart
                data={chartData}
                label="Total Income"
                totalAmount={`$${totalIncome}`}
                colors={COLORS}
                showTextAnchor
            />


           
        </div>

    );
}

export default RecentIncomeWithChart;