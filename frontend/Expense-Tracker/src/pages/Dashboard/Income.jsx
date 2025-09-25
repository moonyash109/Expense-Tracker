import { useEffect, useState } from "react";
import DashboardLayout from "../../componants/layouts/DashboardLayout";
import IncomeOverview from "../../componants/Income/IncomeOverview";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/ApiPath";
import Model from "../../componants/Model";
import AddIncomeForm from "../../componants/Income/AddIncomeForm";
import IncomeList from "../../componants/Income/IncomeList";
import DeleteAlert from "../../componants/DeleteAlert";
import toast from "react-hot-toast";
import { useUserAuth } from "../../hooks/useUserAuth";


function Income() {
    useUserAuth();
    const [openAddIncomeAddModel , setOpenAddIncomeAddModel] = useState(false);
    const [incomeData, setIncomeData] = useState([]);
    const [loading,setLoading] = useState(false);
    const [openDeleteAlert,setOpenDeleteAlert] = useState({show:false , data:null});

    // get all income details
    const getAllIncomeDetails = async() => {
        if(loading) return;

        setLoading(true);

        try{
            const response = await axiosInstance.get(
                `${API_PATHS.INCOME.GET_ALL_INCOME}`
            )
            if(response.data){
                console.log(response.data);
                setIncomeData(response.data);
            }
        }
        catch(error){
            console.log("Something went wrong", error);
        }
        finally{
            setLoading(false);
        }
    };

    // Add income Details 
    const addIncomeDetails = async ({income}) => {
        console.log(income);
        const {source,amount,date,icon} = income;

        // validation checks
        if(!source.trim()){
            toast.error("Source is required");
            return;
        }

        if(!amount || isNaN(amount) || Number(amount) <= 0){
            toast.error("Number should be greater than zero");
            return;
        }

        if(!date){
            toast.error("Date is required");
        }

        try{
            await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME,{source,amount,date,icon});
            setOpenAddIncomeAddModel(false);
            toast.success("Income Added successfuly");
            getAllIncomeDetails();
        }
        catch(error){
            console.error("Error adding income",
            error.response?.data?.messege || error.messege);
        }
        finally{
            getAllIncomeDetails();
        }
    };

    // delete income details
    const deleteIncomeDetails = async (id) => {
        try{
            await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
            setOpenDeleteAlert({show:false , data:null});
            toast.success("Income Details deleted successfully");
            getAllIncomeDetails();
        }
        catch(error){
            console.error("Error Deleting income",
            error.response?.data?.messege || error.messege);
        }
        finally{
            getAllIncomeDetails();
        }
    };

    // handle download income details
    const downloadIncomeDetails = () => {};

    useEffect( () => {
        getAllIncomeDetails();
        return () => {}
    }, [] );
    return (
        <DashboardLayout activeMenu="Income">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    <div className="">
                        <IncomeOverview 
                            transactions={incomeData}
                            onAddIncome={() => setOpenAddIncomeAddModel(true)}
                        />
                    </div>
                    <IncomeList
                        transactions={incomeData}
                        onDelete = {(id) => {
                            //console.log(id);
                            setOpenDeleteAlert({show:true,data: id});
                        }}
                        onDownload={downloadIncomeDetails}
                    
                    />
                </div>

               
                <Model
                isOpen={openAddIncomeAddModel}
                onClose={() => { setOpenAddIncomeAddModel(false)}}
                title="Add Income"
                >
                <AddIncomeForm onAddIncome={addIncomeDetails} />    
                </Model>

                <Model
                    isOpen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({show:false,data:null})}
                    title="Delete Income"
                >
                    <DeleteAlert
                        content="Are you sure you want to delete this income deatils ?"
                        onDelete={() => deleteIncomeDetails(openDeleteAlert.data)}
                    />    
                </Model>
            </div>
        </DashboardLayout>
    );
}

export default Income;