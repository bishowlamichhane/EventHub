'use client'

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import Cube from "@/components/ui/Cube";
import {  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle, } from "@/components/ui/card";

  const ExpenseBarChart = dynamic(()=>import('@/components/ui/ExpenseBarChart'),{
    ssr: false,
  });

  const IncomePieChart = dynamic(()=>import('@/components/ui/IncomePieChart'),{
    ssr: false,
  });

interface DashboardContentProps {
  transactions: any[];
}

const DashboardContent = ({ transactions }: DashboardContentProps) => {
  console.log(transactions)
    const SalaryValue = 4000
    const FreelanceValue = 6000
    const InvestmentsValue= 2000
    const OtherVaule= 1000

    // Create data array for the pie chart
   

    const [income,setIncome] = useState<any []>([]); 
    const [expense,setExpense] = useState<any []>([]); 

    useEffect(() => {
      setIncome(transactions.filter((tran)=>(tran.type === "income")))
      setExpense(transactions.filter((tran)=>(tran.type === "expense")))
    }, [transactions])

     // Define colors for different income categories
     const categoryColors: { [key: string]: string } = {
       'salary': '#ffffff',
       'freelance': '#e5e7eb',
       'business': '#d1d5db',
       'bonuses': '#9ca3af',
       'insurance payouts': '#6b7280',
       'selling items': '#4b5563',
       'shares capital': '#374151'
     };

     let incomeData = income.map((inc)=>({
       name: inc.category,
       value: inc.amount,
       color: categoryColors[inc.category.toLowerCase()] || '#9ca3af'
     }))

      let expenseData = expense.map((exp)=>({
       name: exp.category,
       expenses: exp.amount,
     }))

    const [result,setResult ] =useState('')
    const [isSummarizing, setIsSummarizing] = useState(false)
    
    useEffect(()=>{
        const fetchResponse = async () => {
          // Create dynamic input based on actual income data
          if (incomeData.length === 0) {
            setResult('No income data available for analysis.');
            return;
          }

          const dataPoints = incomeData.map(item => `${item.name} (₹${item.value.toLocaleString()})`).join(', ');
          const totalIncomeAmount = incomeData.reduce((sum, item) => sum + item.value, 0);

        
          const input = `Analyze the following pie chart data representing an individual's income sources and provide a summary. The data points are: ${dataPoints}. Total income: ₹${totalIncomeAmount.toLocaleString()}. Highlight the largest source of income and calculate the percentage that each source contributes to the total. Don't show calculation, just summary.`
      
          setIsSummarizing(true);
          setResult('');
      
          try {
            const response = await fetch('/api/gemini', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ prompt: input }),
            });
            
            const data  = await response.json();
            console.log(data)
            if (response.ok && data.success) {
              setResult(data.result);
            } else {
              console.error('API Error:', data.error);
              setResult('Unable to generate analysis at this time.');
            }
          } catch (error) {
            console.error('Fetch Error:', error);
            setResult('Unable to generate analysiss at this time.');
          }
    
          setIsSummarizing(false);
        };
        
        fetchResponse();
      },[income.length])
    
  return (
   
    <main className="py-2 px-12 flex justify-start h-[calc(100vh-5rem)] gap-4">
    <div className="w-7/11 flex flex-col py-4 justify-start gap-2 h-full">
      {/* Container for the cards */}
      <div className="flex justify-between h-50 w-full">
        {/* Your Card components here */}
        <div className="w-56 h-14">
          <Card className="shadow-lg shadow-blue-400/40 rounded-lg">
            <CardHeader>
              <CardTitle>Total Income</CardTitle>
              <CardDescription>Income this month</CardDescription>
            </CardHeader>
            <CardContent>+46000</CardContent>
          </Card>
        </div>
        <div className="w-56 h-14">
        <Card className="shadow-lg shadow-blue-400/40 rounded-lg">              <CardHeader>
              <CardTitle>Total Expenses</CardTitle>
              <CardDescription>Expenses this month</CardDescription>
            </CardHeader>
            <CardContent>-36000</CardContent>
          </Card>
        </div>
        <div className="w-56 h-14 ">
          <Card className="bg-black text-white shadow-lg shadow-blue-400/40 rounded-lg">
            <CardHeader>
              <CardTitle className="text-[#fbc401]">Total Balance</CardTitle>
              <CardDescription className="text-white">Remaining Balance</CardDescription>
            </CardHeader>
            <CardContent>10000</CardContent>
          </Card>
        </div>
      </div>

      {/* This is the div for the graph, now a sibling to the cards container */}
      <div className="h-full w-full relative ">
        {/* Bar graph showing expenses by category */}

      
          <ExpenseBarChart expenseData={expenseData}/>
        <div className="w-30 absolute shadow-grey-700 shadow-md top-1/2 -right-30 h-30 rounded-full -translate-x-1/2 -translate-y-7/8 bg-white  z-99">
          <Cube />
        </div>
       
      </div>
    </div>
    <div className="w-4/11 h-full relative overflow-hidden flex "  >
      <IncomePieChart data={incomeData} result={result} isSummarizing={isSummarizing}/>
        
    </div>
  </main>
  )
}

export default DashboardContent
