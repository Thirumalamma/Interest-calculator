import { useState } from 'react';

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState(1000);
  const [rate, setRate] = useState(5);
  const [time, setTime] = useState(1);
  const [compoundFrequency, setCompoundFrequency] = useState(1);
  const [calculationType, setCalculationType] = useState('simple');

  // Calculate interest based on type
  const calculateInterest = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);
    const n = parseInt(compoundFrequency);
    
    if (calculationType === 'simple') {
      return p * r * t;
    } else {
      return p * Math.pow(1 + (r / n), n * t) - p;
    }
  };

  // Calculate total amount
  const calculateTotal = () => {
    const interest = calculateInterest();
    return parseFloat(principal) + interest;
  };

  // Format currency in Indian Rupees
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const interest = calculateInterest();
  const total = calculateTotal();

  return (
    <div className="max-w-md mx-auto p-6 rounded-lg shadow-xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-purple-100">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
          Thirushi Interest Calculator
        </h2>
        <div className="h-1 w-32 mx-auto mt-2 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full"></div>
      </div>
      
      <div className="mb-5 bg-white p-4 rounded-lg shadow-sm border border-purple-100">
        <label className="block text-gray-800 font-semibold mb-2">
          Calculation Type
        </label>
        <div className="flex gap-4">
          <label className="inline-flex items-center bg-gradient-to-r from-purple-100 to-indigo-100 px-3 py-2 rounded-md cursor-pointer transition-all hover:shadow-md">
            <input
              type="radio"
              className="form-radio h-4 w-4 text-purple-600"
              value="simple"
              checked={calculationType === 'simple'}
              onChange={() => setCalculationType('simple')}
            />
            <span className="ml-2 font-medium text-purple-900">Simple Interest</span>
          </label>
          <label className="inline-flex items-center bg-gradient-to-r from-pink-100 to-purple-100 px-3 py-2 rounded-md cursor-pointer transition-all hover:shadow-md">
            <input
              type="radio"
              className="form-radio h-4 w-4 text-pink-600"
              value="compound"
              checked={calculationType === 'compound'}
              onChange={() => setCalculationType('compound')}
            />
            <span className="ml-2 font-medium text-purple-900">Compound Interest</span>
          </label>
        </div>
      </div>
      
      <div className="mb-5 bg-white p-4 rounded-lg shadow-sm border border-purple-100">
        <label className="block text-gray-800 font-semibold mb-2">
          Principal Amount (₹)
        </label>
        <input
          type="number"
          className="w-full px-4 py-3 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-purple-50"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          min="0"
        />
      </div>
      
      <div className="mb-5 bg-white p-4 rounded-lg shadow-sm border border-purple-100">
        <label className="block text-gray-800 font-semibold mb-2">
          Interest Rate (% per year)
        </label>
        <input
          type="number"
          className="w-full px-4 py-3 border border-indigo-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-indigo-50"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          min="0"
          step="0.01"
        />
      </div>
      
      <div className="mb-5 bg-white p-4 rounded-lg shadow-sm border border-purple-100">
        <label className="block text-gray-800 font-semibold mb-2">
          Time (years)
        </label>
        <input
          type="number"
          className="w-full px-4 py-3 border border-pink-200 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all bg-pink-50"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          min="0.08"
          step="0.08"
        />
      </div>
      
      {calculationType === 'compound' && (
        <div className="mb-5 bg-white p-4 rounded-lg shadow-sm border border-purple-100">
          <label className="block text-gray-800 font-semibold mb-2">
            Compound Frequency
          </label>
          <select
            className="w-full px-4 py-3 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-purple-50"
            value={compoundFrequency}
            onChange={(e) => setCompoundFrequency(e.target.value)}
          >
            <option value="1">Annually (1/year)</option>
            <option value="2">Semi-Annually (2/year)</option>
            <option value="4">Quarterly (4/year)</option>
            <option value="12">Monthly (12/year)</option>
            <option value="365">Daily (365/year)</option>
          </select>
        </div>
      )}
      
      <div className="mt-6 rounded-lg overflow-hidden shadow-lg">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-4 font-semibold text-center text-lg">
          Calculation Results
        </div>
        <div className="p-5 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-gray-700 font-medium text-lg">Interest Earned:</div>
            <div className="font-bold text-right text-lg text-green-600">{formatCurrency(interest)}</div>
            
            <div className="text-gray-700 font-medium text-lg">Total Amount:</div>
            <div className="font-bold text-right text-lg text-purple-600">{formatCurrency(total)}</div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center text-purple-600 text-sm font-medium border-t border-purple-100 pt-4">
        © {new Date().getFullYear()} Thirushi Interest Calculator. All Rights Reserved.
      </div>
    </div>
  );
}