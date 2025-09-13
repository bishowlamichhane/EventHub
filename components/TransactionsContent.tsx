'use client'
import { useEffect, useState } from "react";

const TransactionsContent = ({transactions}) => {
  const [selected,setSelected] = useState("income");
  const [incomeType,setIncomeType] = useState("regular");
  const [expenseType,setExpenseType] = useState("fixed");
  const [incomeCategory,setIncomeCategory] = useState("salary");
  const [expenseCategory,setExpenseCategory] = useState("rent");
  const [variableCategory,setVariableCategory] = useState("bonuses");
  const [expenseVariable,setExpenseVariable] = useState("groceries");
  const [paymentMethod,setPaymentMethod] = useState("cash");
  const [date,setDate] = useState("");
  const [amount,setAmount] = useState("");
  const [description,setDescription] = useState("");
  const [receiptFile,setReceiptFile] = useState<File | null>(null);
  const [billFile,setBillFile] = useState<File | null>(null);
  const handleIncomeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("type", "income");
      formData.append("category", 
        incomeType === "regular" ? incomeCategory : variableCategory
      );
      formData.append("date", date);
      formData.append("amount", amount);
      formData.append("description", description);
      formData.append("paymentMethod", paymentMethod);

      if (receiptFile) {
        formData.append("receipt", receiptFile);
      }

      const res = await fetch("/api/add-income", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Something went wrong");
      } else {
        alert("Income saved successfully!");
        // Reset form
        setAmount("");
        setDescription("");
        setDate("");
        setReceiptFile(null);
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting income form");
    }
  };

  const handleExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("type", "expense");
      formData.append("category", 
        expenseType === "fixed" ? expenseCategory : expenseVariable
      );
      formData.append("date", date);
      formData.append("amount", amount);
      formData.append("description", description);
      formData.append("paymentMethod", paymentMethod);

      if (billFile) {
        formData.append("bill", billFile);
      }

      const res = await fetch("/api/add-expense", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Something went wrong");
      } else {
        alert("Expense saved successfully!");
        // Reset form
        setAmount("");
        setDescription("");
        setDate("");
        setBillFile(null);
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting expense form");
    }
  };

  return (
    <div className="py-2 px-12 w-screen min-h-[calc(100vh-5rem)] flex flex-col">
      <div className="p-4 border border-1 border-slate-400 w-3/4 mx-auto mt-4 rounded-xl">

        {/* Entry Type Switch */}
        <div className="w-full flex gap-4">
          <label>Entry Type</label>
          <input type="radio" name="entry" checked={selected === "income"} onChange={()=>setSelected("income")}/>
          <p>Income</p>
          <input type="radio" name="entry" checked={selected === "expense"} onChange={()=>setSelected("expense")}/>
          <p>Expense</p>
        </div>

        {/* Income Form */}
        {selected === "income" ? (
          <form onSubmit={handleIncomeSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <label>Income Category</label>
              <select className="ml-4 p-2 border border-1" value={incomeType} onChange={(e) => setIncomeType(e.target.value)}>
                <option value="regular">Regular Income</option>
                <option value="variable">Variable Income</option>
              </select>
            </div>

            {incomeType === "regular" ? (
              <div className="flex gap-4">
                <input type="radio" name="regular" value="salary" checked={incomeCategory === "salary"} onChange={(e) => setIncomeCategory(e.target.value)}/>
                <label>Salary</label>
                <input type="radio" name="regular" value="freelance" checked={incomeCategory === "freelance"} onChange={(e) => setIncomeCategory(e.target.value)}/>
                <label>Freelance</label>
                <input type="radio" name="regular" value="business" checked={incomeCategory === "business"} onChange={(e) => setIncomeCategory(e.target.value)}/>
                <label>Investment/Dividend</label>
              </div>
            ) : (
              <div className="flex gap-4">
                <input type="radio" name="variable" value="bonuses" checked={variableCategory === "bonuses"} onChange={(e) => setVariableCategory(e.target.value)}/>
                <label>Bonuses</label>
                <input type="radio" name="variable" value="insurance payouts" checked={variableCategory === "insurance payouts"} onChange={(e) => setVariableCategory(e.target.value)}/>
                <label>Insurance Payouts</label>
                <input type="radio" name="variable" value="selling items" checked={variableCategory === "selling items"} onChange={(e) => setVariableCategory(e.target.value)}/>
                <label>Shares Capital Gain</label>
                <input type="radio" name="variable" value="shares capital" checked={variableCategory === "shares capital"} onChange={(e) => setVariableCategory(e.target.value)}/>
                <label>Shares Capital Gain</label>
              </div>
            )}

            <div className="flex gap-4">
              <label>Date</label>
              <input type="date" className="border border-1" value={date} onChange={(e)=>setDate(e.target.value)} />
            </div>

            <div className="flex gap-4 items-center">
              <label>Amount</label>
              <input type="number" className="border px-2 py-1 border-1" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            </div>

            <div className="flex gap-4 w-96">
              <label>Description</label>
              <textarea className="px-2 w-full h-full py-1 border border-1" value={description} onChange={(e)=>setDescription(e.target.value)} />
            </div>

            <div className="flex gap-4 items-center">
              <label>Payment Method</label>
              <input type="radio" name="payment" value="cash" checked={paymentMethod === "cash"} onChange={(e)=>setPaymentMethod(e.target.value)}/>
              <label>Cash</label>
              <input type="radio" name="payment" value="savings" checked={paymentMethod === "savings"} onChange={(e)=>setPaymentMethod(e.target.value)}/>
              <label>Savings</label>
              <input type="radio" name="payment" value="credit" checked={paymentMethod === "credit"} onChange={(e)=>setPaymentMethod(e.target.value)}/>
              <label>Credit Card</label>
            </div>

            <div className="flex gap-4 items-center">
              <label className="font-medium text-gray-700">Receipt Photo</label>
              <div className="relative">
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  id="receipt-upload"
                  onChange={(e)=>setReceiptFile(e.target.files?.[0] || null)}
                />
                <label 
                  htmlFor="receipt-upload" 
                  className="cursor-pointer bg-black/70 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors duration-200 inline-block"
                >
                  Choose File
                </label>
                <span className="ml-2 text-sm text-gray-500">{receiptFile ? receiptFile.name : "No file chosen"}</span>
              </div>
            </div>

            <button type="submit" className="border border-1 w-46">Save</button>
          </form>
        ) : (
          
<form onSubmit={handleExpenseSubmit} className="mt-8 flex flex-col gap-4">

<div>
  <label>Expense Category</label>
  <select className="ml-4 p-2 border border-1" value={expenseType} onChange={(e) => setExpenseType(e.target.value)}>
    <option value="fixed">Fixed Expense</option>
    <option value="variable">Variable Expense</option>
  </select>
</div>

{
expenseType === "fixed" ? 
 <div className="flex gap-4">
  <input name="fixed" type="radio" value="rent" checked={expenseCategory === "rent"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Rent/Mortgage</label>
  <input name="fixed" type="radio" value="utilities" checked={expenseCategory === "utilities"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Utilities {"("}Electricity,Water {")"}</label>
  <input name="fixed" type="radio" value="bill" checked={expenseCategory === "bill"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Internet/Phone Bill</label>
  <input name="fixed" type="radio" value="loan" checked={expenseCategory === "loan"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Loan Repayment</label>
  <input name="fixed" type="radio" value="education" checked={expenseCategory === "education"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Education Fees</label>
  <input name="fixed" type="radio" value="subscription" checked={expenseCategory === "subscription"} onChange={(e) => setExpenseCategory(e.target.value)}/>
  <label>Subscription</label>
</div> :  <div className="flex gap-4">
   <input name="variable" type="radio" value="groceries" checked={expenseVariable === "groceries"} onChange={(e) => setExpenseVariable(e.target.value)}/>
   <label>Groceries</label>
   <input name="variable" type="radio" value="transportation" checked={expenseVariable === "transportation"} onChange={(e) => setExpenseVariable(e.target.value)}/>
   <label>Transportation</label>
   <input name="variable" type="radio" value="healthcare" checked={expenseVariable === "healthcare"} onChange={(e) => setExpenseVariable(e.target.value)}/>
   <label>Healtcare & Medicine</label>
   <input name="variable" type="radio" value="vehicle" checked={expenseVariable === "vehicle"} onChange={(e) => setExpenseVariable(e.target.value)}/>
   <label>Vehicle Maintenance</label>
   <input name="variable" type="radio" value="accessories" checked={expenseVariable === "accessories"} onChange={(e) => setExpenseVariable(e.target.value)}/>
   <label>Clothing and Accessories</label>
</div>
}
<div className=" flex gap-4">
<label>Date</label>
<input type="date" className="border border-1" value={date} onChange={(e)=>setDate(e.target.value)} />
</div>

<div className=" flex gap-4 items-center">
<label>Amount</label>
<input type="number" className="border px-2 py-1 border-1" value={amount} onChange={(e)=>setAmount(e.target.value)} />
</div>

<div className=" flex gap-4  w-96 ">
<label>Description</label>
<textarea  className="px-2 w-full h-full py-1 border border-1" value={description} onChange={(e)=>setDescription(e.target.value)} />
</div>

<div className=" flex gap-4 items-center">
 <label>Payment Method</label>
 <input name="payment" type="radio" value="cash" checked={paymentMethod === "cash"} onChange={(e) => setPaymentMethod(e.target.value)}/>
   <label>Cash</label>
   <input name="payment" type="radio" value="savings" checked={paymentMethod === "savings"} onChange={(e) => setPaymentMethod(e.target.value)}/>
   <label>Savings Account</label>
   <input name="payment" type="radio" value="credit" checked={paymentMethod === "credit"} onChange={(e) => setPaymentMethod(e.target.value)}/>
   <label>Credit Card</label>
</div>

<div className="flex gap-4 items-center">
<label className="font-medium text-gray-700">Bill Photo</label>
<div className="relative">
  <input 
    type="file" 
    accept="image/*" 
    className="hidden" 
    id="bill-upload"
    onChange={(e)=>setBillFile(e.target.files?.[0] || null)}
  />
  <label 
    htmlFor="bill-upload" 
    className="cursor-pointer bg-black/70 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors duration-200 inline-block"
  >
    Choose File
  </label>
  <span className="ml-2 text-sm text-gray-500">{billFile ? billFile.name : "No file chosen"}</span>
</div>
</div>

<button type="submit" className=" border border-1 w-46"> Save</button>

</form>
        )}

      </div>
      <div>
      <div className="flex justify-between">
          <p className="text-lg font-medium text-gray-600">Net Asset Evaluation</p>
        
      
          
          </div>

        <div className="flex-1 overflow-y-auto">
          {
            transactions
              .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
              .slice(0, 5)
              .map((inc,index)=>(
                <div key={index} className="w-7/8 flex items-center mt-4 border-b border-gray-200 pb-3">
                  <div className="w-32 text-sm text-gray-600 overflow-hidden">{new Date(inc?.date).toLocaleDateString()}</div>
                  <div className="flex flex-col items-start flex-1 ml-4">
                    <p className="flex items-center text-semibold text-sm">{inc.type === "income" ? "Income" : "Expense"} - {inc.category}</p>
                    <p className="text-xs text-gray-500">{inc.description}</p>
                  </div>
                  <div className={`text-sm font-medium ${inc.type === "income" ? "text-green-600" : "text-red-600"}`}>{inc.type === "income" ? "+" : "-"}{inc.amount}</div>
                </div>
              ))
          }
        </div>
         
      </div>
    </div>
  );
};

export default TransactionsContent;
