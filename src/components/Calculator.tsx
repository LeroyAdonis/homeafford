import { useState } from 'react';

const Calculator: React.FC = () => {
  const [income, setIncome] = useState('');
  const [debts, setDebts] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [result, setResult] = useState<null | string>(null);

  const calculate = () => {
    const incomeValue = parseFloat(income);
    const debtsValue = parseFloat(debts);
    const downPaymentValue = parseFloat(downPayment);
    const interestRateValue = parseFloat(interestRate) / 100;
    
    if (isNaN(incomeValue) || isNaN(debtsValue) || isNaN(downPaymentValue) || isNaN(interestRateValue)) {
      setResult('Please fill in all fields with valid numbers!');
      return;
    }

    const maxHousePrice = incomeValue * 4 - debtsValue + downPaymentValue; // Simplified formula
    setResult(`Maximum House Price: $${maxHousePrice.toFixed(2)}`);
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mortgage Affordability Calculator</h1>
      <div className="space-y-4">
        <input
          type="number"
          placeholder="Annual Income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Monthly Debts"
          value={debts}
          onChange={(e) => setDebts(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Down Payment"
          value={downPayment}
          onChange={(e) => setDownPayment(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Interest Rate (%)"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button
          onClick={calculate}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Calculate
        </button>
      </div>
      {result && <div className="mt-4 p-2 bg-green-100 text-green-800 rounded">{result}</div>}
    </div>
  );
};

export default Calculator;