const Income = require("../models/Income");
const Expense = require("../models/Expense");
const { isValidObjectId, Types } = require("mongoose");

// Get Dashboard Data
exports.getDashboardData = async (req, res) => {
    try {
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(String(userId));

        // Fetch total income
        const totalIncome = await Income.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);

        console.log("total Income" , {totalIncome , userId : isValidObjectId(userId)});

        // Fetch total expense
        const totalExpense = await Expense.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);

        // Get income transactions from last 60 days
        const last60DaysIncomeTransactions = await Income.find({
            userId,
            date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) }
        }).sort({ date: -1 });

        const incomeLast60Days = last60DaysIncomeTransactions.reduce(
            (sum, transaction) => sum + transaction.amount,
            0
        ); 

        // Get expense transactions from last 30 days
        const last30DaysExpenseTransactions = await Expense.find({
            userId,
            date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
        }).sort({ date: -1 });

        const expenseLast30Days = last30DaysExpenseTransactions.reduce(
            (sum, txn) => sum + txn.amount,
            0
        );

        // Get last 5 transactions (combined)
        const lastTransactions = [
            ...(await Income.find({userId}).sort({date:-1}).limit(5)).map(
                (txn) => ({
                    ...txn.toObject(),
                    type : "income"
                }),

            ),
            ...(await Expense.find({userId}).sort({date : -1}).limit(5)).map(
                (txn) =>({
                    ...txn.toObject(),
                    type:"expense",

                })
            ),
        ].sort((a,b) => b.date - a.date); // sort latest first

        // finalm resposnse
        res.json({
            totalBalence :(totalIncome[0] ?.total || 0) - (totalExpense[0] ?.total || 0),
            totalIncome : totalIncome[0] ?.total || 0,
            totalExpense : totalExpense[0] ?.total || 0,
            last30DaysExpense : {
                total : expenseLast30Days,
                transaction : last30DaysExpenseTransactions,
            },
            last60DaysIncome : {
                total : incomeLast60Days,
                transaction : last60DaysIncomeTransactions,    
            },
            recentTransaction : lastTransactions
        });

    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ message: "Server Error", error });
    }
};