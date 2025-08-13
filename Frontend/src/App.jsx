// App.js
import React, { useState, useEffect } from "react";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import ExpenseChart from "./ExpenseChart";
import { GoSun } from "react-icons/go";
import { IoMoon } from "react-icons/io5";
import axios from "axios";
import Calculator from "./Calculator";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleAddExpense = (newExpense) => {
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  const handleExpenseDeleted = () => {
    setExpenses((prevExpenses) => [...prevExpenses]);
  };

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/getExpenses"
        );
        setExpenses(response.data);
      } catch (error) {
        console.error("Error fetching expenses:", error.message);
      }
    };

    fetchExpenses();
  }, [handleExpenseDeleted]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  return (
    <div
      className={`flex flex-col items-center justify-start min-h-screen w-full bg-gray-100 dark:bg-gray-800 ${
        isDarkMode ? "dark" : ""
      } pb-8`}
    >
      <div className="w-full max-w-6xl mx-auto">
      <div className="mb-4">
    <h1 className="text-6xl font-black text-center mb-2 font-['Poppins'] transition-colors duration-300 tracking-tight dark:text-emerald-400 text-indigo-600 hover:text-indigo-700 dark:hover:text-emerald-300 transform hover:scale-105 drop-shadow-xl">
      Expense Tracker with Integrated Calculator
    </h1>
    <div className="text-right">
      <div className="flex flex-col items-end">
        <span className="text-2xl font-semibold font-['Montserrat'] text-indigo-500 dark:text-emerald-300 transition-all duration-300 hover:tracking-wider">
          Godwin
        </span>
        <span className="text-sm italic font-light text-gray-600 dark:text-gray-300 tracking-wide transition-colors duration-300">
          Developer of the Project
        </span>
      </div>
    </div>
  </div>

        {/* Main expense tracker section */}
        <div className="flex flex-col md:flex-row bg-white rounded-md shadow-md dark:bg-gray-900 mb-8">
          <div className="w-full p-4 overflow-y-auto border-r border-gray-200 dark:border-gray-700 md:w-1/4">
            <h1 className="mb-6 text-3xl font-bold dark:text-teal-300">
              Expense Tracker
            </h1>
            <TransactionForm onAddExpense={handleAddExpense} />
          </div>
          <div className="w-full p-4 overflow-y-auto md:w-1/2">
            <TransactionList
              onExpenseDeleted={handleExpenseDeleted}
              expenses={expenses}
            />
          </div>
          <div className="p-4 border-l border-gray-200 dark:border-gray-700 md:w-1/4">
            <ExpenseChart expenses={expenses} />
          </div>
        </div>

        {/* Calculator section */}
        <div className="w-full flex justify-center">
          <Calculator />
        </div>
      </div>

      {/* Dark mode toggle */}
      <div className="fixed top-4 right-4">
        <button
          onClick={toggleDarkMode}
          className={`p-2 text-white rounded-md ${
            isDarkMode ? "bg-teal-700" : "bg-blue-500"
          }`}
        >
          {isDarkMode ? <IoMoon /> : <GoSun />}
        </button>
      </div>
    </div>
  );
}

export default App;