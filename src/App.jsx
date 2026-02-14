import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { provider } from "./ethereum";
import WalletProtocols from "./components/WalletProtocols";

function App() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);
  const [toAddress, setToAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showKey, setShowKey] = useState(false);

  // 🔄 Restore wallet + wallet-specific transactions on refresh
  useEffect(() => {
    const restore = async () => {
      const savedKey = localStorage.getItem("privateKey");
      if (!savedKey) return;

      const restoredWallet = new ethers.Wallet(savedKey);
      const bal = await provider.getBalance(restoredWallet.address);

      setWallet(restoredWallet);
      setBalance(ethers.formatEther(bal));

      const txKey = `txHistory_${restoredWallet.address}`;
      const savedTxs = JSON.parse(localStorage.getItem(txKey)) || [];
      setTransactions(savedTxs);
    };

    restore();
  }, []);

  // 🔐 Create wallet with protocol (one wallet by default)
  const createWallet = async () => {
    const existingKey = localStorage.getItem("privateKey");

    if (existingKey) {
      const confirmNew = window.confirm(
        "A wallet already exists.\n\nCreating a new wallet will replace it.\nMake sure you have saved your private key.\n\nContinue?"
      );
      if (!confirmNew) return;
    }

    const newWallet = ethers.Wallet.createRandom();
    localStorage.setItem("privateKey", newWallet.privateKey);

    setWallet(newWallet);
    setShowKey(false);
    setTransactions([]);

    const bal = await provider.getBalance(newWallet.address);
    setBalance(ethers.formatEther(bal));
  };

  // 💸 Send ETH (store tx locally per wallet)
  const sendETH = async () => {
    if (!wallet || !toAddress || !amount) return;

    try {
      setLoading(true);
      const connectedWallet = wallet.connect(provider);

      const tx = await connectedWallet.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amount),
      });

      const newTx = {
        hash: tx.hash,
        from: wallet.address,
        to: toAddress,
        value: ethers.parseEther(amount).toString(),
      };

      const txKey = `txHistory_${wallet.address}`;
      const storedTxs = JSON.parse(localStorage.getItem(txKey)) || [];

      localStorage.setItem(
        txKey,
        JSON.stringify([newTx, ...storedTxs])
      );

      setTransactions((prev) => [newTx, ...prev]);

      await tx.wait();

      const bal = await provider.getBalance(wallet.address);
      setBalance(ethers.formatEther(bal));
    } catch (err) {
      alert("Transaction failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>♦ Crypto Wallet & Transaction Explorer</h1>

      <button className="primary" onClick={createWallet}>
        {wallet ? "Create New Wallet" : "Generate Wallet"}
      </button>

      {/* 🧠 Protocols / How it works */}
      <WalletProtocols />

      {/* Wallet Info */}
      {wallet && (
        <div className="card">
          <p><b>Wallet Address</b></p>
          <p className="mono">{wallet.address}</p>

          <p><b>Balance:</b> {balance} ETH</p>

          <button onClick={() => setShowKey(!showKey)}>
            {showKey ? "Hide Private Key" : "Show Private Key"}
          </button>

          {showKey && (
            <p className="mono">{wallet.privateKey}</p>
          )}
        </div>
      )}

      {/* Send ETH */}
      {wallet && (
        <div className="card">
          <h3>Send ETH</h3>

          <input
            placeholder="Receiver Address"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
          />

          <input
            placeholder="Amount (ETH)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            className="primary"
            onClick={sendETH}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send ETH"}
          </button>
        </div>
      )}

      {/* Wallet Transaction History */} 
      {wallet && transactions.length > 0 && (
        <div className="card">
          <h3>All Transactions by This Wallet</h3>

          {transactions.map((tx, i) => (
            <div key={i} className="tx">
              <a
                href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mono"
              >
                {tx.hash}
              </a>
              <p>{ethers.formatEther(BigInt(tx.value))} ETH</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
