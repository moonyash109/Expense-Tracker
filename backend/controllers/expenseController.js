const Expense = require("../models/Expense");
const User = require("../models/User");
const xlsx = require('xlsx');

// add Expense source
exports.addExpense = async (req, res) => {
    const userId = req.user.id;
    //console.log(userId);
    try {
        const { icon, category, amount, date } = req.body;
        // validation for check fields
        if (!category || !amount || !date) {
            return res.status(400).json({ message: "All Fields are required" });
        }
        console.log("validation worked");
        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date)
        });

        console.log("new Expense Added");
        await newExpense.save();
        console.log("income saved");
        res.status(200).json(newExpense);
        console.log("data inserted");
    }
    catch (err) {
        console.error("Error while saving income:", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message,
            stack: err.stack
        });
    }
};
// get all Expenses sources
exports.getAllExpense = async (req, res) => {
    const userId = req.user.id;
    //console.log(userId);
    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 });
        res.json(expense);
    }
    catch (err) {
        console.error("Error fetching income:", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message,
            stack: err.stack
        });
    }
}

// delete income source
exports.deleteExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        //console.log("Id on backend :- ",userId);
        await Expense.findOneAndDelete(req.params.id);
        res.json({ message: "Expense deleted successfully " });
    }
    catch (err) {
        console.error("Error fetching Expense:", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message,
            stack: err.stack
        });
    }
}
// download  income source in Excel
exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try{
        const expense = await Expense.find({userId}).sort({date : -1});
        // prepare data for excel
        const data = expense.map((item) => ({
           Source : item.category,
           Amount : item.amount,
           Date : item.date 
        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense");
        xlsx.writeFile(wb,'expense_details.xlsx');
        res.download('expense_details.xlsx');

    }
    catch(err){
        res.status(500).json({message  : "Server Error"});
    }
}