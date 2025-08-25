import React, { useState } from 'react';
import Header from './components/Header';
import BorrowInterface from './components/BorrowInterface';

function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('2csG...hN8j');

  const handleWalletConnect = () => {
    // Simulate wallet connection
    setWalletConnected(true);
    setWalletAddress('2csGhdmHLdqLm4hN8jKgFp9Bb8Ev6hN8j');
  };

  const handleWalletDisconnect = () => {
    setWalletConnected(false);
    setWalletAddress('');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onWalletConnect={handleWalletConnect}
        onWalletDisconnect={handleWalletDisconnect}
      />
      
      <main className="pt-16 pb-8">
        <div className="max-w-2xl mx-auto px-4">

          
          <BorrowInterface />
          

        </div>
      </main>
    </div>
  );
}

export default App;