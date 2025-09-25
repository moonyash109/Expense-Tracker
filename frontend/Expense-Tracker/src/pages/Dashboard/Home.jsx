import React, { useEffect, useState } from "react";
import DashboardLayout from "../../componants/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/ApiPath";
import { LuDollarSign, LuHandCoins, LuWalletMinimal } from "react-icons/lu";
import { IoMdCard } from "react-icons/io";
import InfoCard from "../../componants/Cards/InfoCard";
import { addThousandSeparator } from "../../utils/helper";
import RecentTransactions from "../../componants/Dashboard/RecentTransactions";
import FinanceOverview from "../../componants/Dashboard/FinanceOverview";
import ExpenseTransactions from "../../componants/Dashboard/ExpenseTransactions";
import Last30DaysExpense from "../../componants/Dashboard/Last30DaysExpense";
import RecentIncomeWithChart from "../../componants/Dashboard/RecentIncomeWithChart";
import RecentIncome from "../../componants/Dashboard/RecentIncome";


function Home() {

    useUserAuth();
    const navigate = useNavigate();

    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);
    const fetchDashboardData = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const response = await axiosInstance.get(
                `${API_PATHS.DASHBOARD.GET_DATA}`
            );
            if (response.data) {
                setDashboardData(response.data);
            }

        }
        catch (error) {
            console.log("Something went wrong. Please try again", error);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchDashboardData();
        return () => { }
    }, []);



    return (
        <div>

            <DashboardLayout activeMenu="Dashboard">
                <div className="my-5 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InfoCard
                            icon={<IoMdCard />}
                            label="Total Balence"
                            value={addThousandSeparator(dashboardData?.totalBalence || 0)}
                            color="bg-primary"
                        />
                        <InfoCard
                            icon={<IoMdCard />}
                            label="Total Income"
                            value={addThousandSeparator(dashboardData?.totalIncome || 0)}
                            color="bg-green-500"
                        />
                        <InfoCard
                            icon={<IoMdCard />}
                            label="Total Expenese"
                            value={addThousandSeparator(dashboardData?.totalExpense || 0)}
                            color="bg-red-500"
                        />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-6 ">


                        <RecentTransactions
                            transactions={dashboardData?.recentTransaction}
                            onSeeMore={() => navigate("/expense")}
                        />
                        <FinanceOverview
                            totalBalence={dashboardData?.totalBalence || 0}
                            totalIncome={dashboardData?.totalIncome || 0}
                            totalExpense={dashboardData?.totalExpense || 0}
                        />

                        <ExpenseTransactions
                            transactions={dashboardData?.last30DaysExpense?.transaction || []}
                            onSeeMore={() => navigate("/expense")}
                        />

                        <Last30DaysExpense
                            data={dashboardData?.last30DaysExpense?.transaction || []}
                        />

                        <RecentIncomeWithChart
                            data={dashboardData?.last60DaysIncome.transaction}
                            totalIncome={LuDollarSign?.totalIncome || 0}
                        />



                        <RecentIncome
                            transactions={dashboardData?.last60DaysIncome.transaction}
                            onSeeMore={() => navigate("/income")}

                        />

                    </div>
                </div>
            </DashboardLayout>

        </div>
    );
}

export default Home;