import React, { useState } from 'react';
import { ChevronDown, Plus, Settings } from 'lucide-react';

interface Token {
  symbol: string;
  name: string;
  icon: string;
  balance?: number;
}

const tokens: Token[] = [
  { symbol: 'SOL', name: 'Solana', icon: '◎', balance: 5.6 },
  { symbol: 'USDC', name: 'USD Coin', icon: '$', balance: 100.0 },
  { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ', balance: 0.5 },
  { symbol: 'BTC', name: 'Bitcoin', icon: '₿', balance: 0.01 },
];

const BorrowInterface: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'borrow' | 'swap'>('borrow');
  const [selectedCollateral, setSelectedCollateral] = useState<Token>(tokens[0]);
  const [selectedBorrow, setSelectedBorrow] = useState<Token | null>(null);
  const [collateralAmount, setCollateralAmount] = useState<string>('0');
  const [borrowAmount, setBorrowAmount] = useState<string>('');
  const [showCollateralDropdown, setShowCollateralDropdown] = useState(false);
  const [showBorrowDropdown, setShowBorrowDropdown] = useState(false);

  return (
    <div className="w-full max-w-lg mx-auto bg-white overflow-hidden">
      {/* Tab Header */}
      <div className="flex items-center justify-between p-4 pb-0">
        <button
          onClick={() => setActiveTab('borrow')}
          className={`py-2 px-4 font-semibold text-lg transition-all rounded-full ${
            activeTab === 'borrow'
              ? 'text-gray-900 bg-gray-100'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Borrow
        </button>
        <button
          onClick={() => setActiveTab('swap')}
          className={`py-2 px-4 font-semibold text-lg transition-all rounded-full ${
            activeTab === 'swap'
              ? 'text-gray-900 bg-gray-100'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Swap
        </button>
        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors ml-auto">
          <Settings className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Collateral Section */}
        <div className="space-y-3">
          <div className="bg-gray-100 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-medium text-gray-500">Collateral</h3>
              <span className="text-sm text-gray-500">
                Balance <span className="font-medium text-blue-600">5.6 SOL</span>
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <input
                type="text"
                value={collateralAmount}
                onChange={(e) => setCollateralAmount(e.target.value)}
                placeholder="0"
                className="text-4xl font-bold bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 w-32"
              />
              
              <div className="relative">
                <button
                  onClick={() => setShowCollateralDropdown(!showCollateralDropdown)}
                  className="flex items-center space-x-2 bg-white px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    ◎
                  </div>
                  <span className="font-medium text-gray-900">SOL</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>

                {showCollateralDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                    {tokens.map((token) => (
                      <button
                        key={token.symbol}
                        onClick={() => {
                          setSelectedCollateral(token);
                          setShowCollateralDropdown(false);
                        }}
                        className="flex items-center space-x-3 w-full px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {token.icon}
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-gray-900">{token.symbol}</div>
                          <div className="text-xs text-gray-500">{token.name}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Borrow Section */}
        <div className="space-y-3">
          <div className="bg-gray-100 rounded-2xl p-4">
            {selectedBorrow ? (
              <div>
                <h3 className="text-base font-medium text-gray-500 mb-4">You borrow</h3>
                <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={borrowAmount}
                  onChange={(e) => setBorrowAmount(e.target.value)}
                  placeholder="0"
                  className="text-2xl font-semibold bg-transparent border-none outline-none text-gray-900 placeholder-gray-300 flex-1"
                />
                <button
                  onClick={() => setShowBorrowDropdown(!showBorrowDropdown)}
                  className="flex items-center space-x-2 bg-white px-3 py-2 rounded-full border border-gray-200 hover:border-gray-300 transition-colors relative"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {selectedBorrow.icon}
                  </div>
                  <span className="font-medium text-gray-900">{selectedBorrow.symbol}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium text-gray-500">You borrow</h3>
                <button
                  onClick={() => setShowBorrowDropdown(true)}
                  className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 transition-colors group"
                >
                  <Plus className="h-4 w-4 text-blue-500 group-hover:text-blue-600" />
                  <span className="font-medium">Select an asset to borrow</span>
                </button>
              </div>
            )}

            {showBorrowDropdown && (
              <div className="absolute right-4 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                {tokens.filter(token => token.symbol !== selectedCollateral.symbol).map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setSelectedBorrow(token);
                      setShowBorrowDropdown(false);
                    }}
                    className="flex items-center space-x-3 w-full px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {token.icon}
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-gray-900">{token.symbol}</div>
                      <div className="text-xs text-gray-500">{token.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Select Token Button */}
        <button className="w-full bg-blue-200 hover:bg-blue-300 text-white font-semibold py-4 px-6 rounded-xl transition-colors">
          {selectedBorrow ? 'Confirm Borrow' : 'Select a token'}
        </button>
      </div>
    </div>
  );
};

export default BorrowInterface;