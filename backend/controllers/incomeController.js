const Income = require("../models/Income");
const User = require("../models/User");
const xlsx = require('xlsx');

// add income source
exports.addIncome = async (req, res) => {
    const userId = req.user.id;
    //console.log(userId);
    try {
        const { icon, source, amount, date } = req.body;
        // validation for check fields
        if (!source || !amount || !date) {
            return res.status(400).json({ message: "All Fields are required" });
        }
        console.log("validation worked");
        const newIncome = new Income({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        });

        console.log("new Income created");
        await newIncome.save();
        console.log("income saved");
        res.status(200).json(newIncome);
        console("data inserted");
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
// get all income sources
exports.getAllIncome = async (req, res) => {
    const userId = req.user.id;
    //console.log(userId);
    try {
        const income = await Income.find({ userId }).sort({ date: -1 });
        res.json(income);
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
exports.deleteIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        await Income.findByIdAndDelete(req.params.id);
        res.json({ message: "Income deleted successfully " });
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
// download  income source in Excel
exports.downloadIncomeExcel = async (req, res) => {
    const userId = req.user.id;
    try{
        const income = await Income.find({userId}).sort({date : -1});
        // prepare data for excel
        const data = income.map((item) => ({
           Source : item.source,
           Amount : item.amount,
           Date : item.date 
        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Income");
        xlsx.writeFile(wb,'income_details.xlsx');
        res.download('income_details.xlsx');

    }
    catch(err){
        res.status(500).json({message  : "Server Error"});
    }
}