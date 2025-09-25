import { useUserAuth } from "../../hooks/useUserAuth";
import DashboardLayout from "../../componants/layouts/DashboardLayout";
import { useEffect, useState } from "react";
import { API_PATHS } from "../../utils/ApiPath";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import ExpenseOverview from "../../componants/Expense/ExpenseOverview";
import Model from "../../componants/Model";
import AddExpenseForm from "../../componants/Expense/AddExpenseForm";
import ExpenseList from "../../componants/Expense/ExpenseList";
import DeleteAlert from "../../componants/DeleteAlert";


function Expense() {

    useUserAuth();
    const [openAddExpenseAddModel, setOpenAddExpenseAddModel] = useState(false);
    const [expenseData, setExpenseData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });


    // get all Expense details
    const getAllExpenseDetails = async () => {
        if (loading) return;

        setLoading(true);

        try {
            const response = await axiosInstance.get(
                `${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`
            )
            if (response.data) {
                setExpenseData(response.data);
            }
        }
        catch (error) {
            console.log("Something went wrong", error);
        }
        finally {
            setLoading(false);
        }
    };

    // Add Expense Details 
    const addExpenseDetails = async (income) => {

        const { category, amount, date, icon } = income;

        // validation checks
        if (!category.trim()) {
            toast.error("category is required");
            return;
        }

        if (!amount || isNaN(amount) || Number(amount) <= 0) {
            toast.error("Number should be greater than zero");
            return;
        }

        if (!date) {
            toast.error("Date is required");
        }

        try {
            await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, { category, amount, date, icon });
            setOpenAddExpenseAddModel(false);
            toast.success("Expense Added successfuly");
            getAllExpenseDetails();
        }
        catch (error) {
            console.error("Error adding Expense",
                error.response?.data?.messege || error.messege);
        }
        finally {
            getAllExpenseDetails();
        }
    };

    // delete Expense details
    const deleteExpenseDetails = async (id) => {
        try {
            //console.log("id in expense page");
            await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
            setOpenDeleteAlert({ show: false, data: null });
            toast.success("Expense Details deleted successfully");
        } catch (error) {
            console.error("Error Deleting Expense", error.response?.data?.message || error.message);
        } finally {
            getAllExpenseDetails(); 
        }
    };

    const downloadIncomeDetails = () => { };
    useEffect(() => {
        getAllExpenseDetails();

        return () => { }
    }, []);

    return (
        <DashboardLayout activeMenu="Expense">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    <div className="">
                        <ExpenseOverview
                            transactions={expenseData}
                            onExpenseIncome={() => setOpenAddExpenseAddModel(true)}
                        />
                    </div>
                    <ExpenseList
                        transactions={expenseData}
                        onDelete={(id) => {
                            setOpenDeleteAlert({ show: true, data: id });
                        }}
                        onDownload={downloadIncomeDetails}

                    />
                </div>
                <Model
                    isOpen={openAddExpenseAddModel}
                    onClose={() => setOpenAddExpenseAddModel(false)}
                    title="Add expense"
                >
                    <AddExpenseForm onAddExpense={addExpenseDetails} />
                </Model>

                <Model
                    isOpen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                    title="Delete Expense"
                >
                    <DeleteAlert
                        content="Are you sure you want to delete this Expense deatils ?"
                        onDelete={() => deleteExpenseDetails(openDeleteAlert.data)}
                    />
                </Model>



            </div>

        </DashboardLayout>


    );
}

export default Expense;