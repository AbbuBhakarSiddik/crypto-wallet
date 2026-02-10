import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { provider } from "./ethereum";

function App() {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);
  const [toAddress, setToAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [txHash, setTxHash] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Restore wallet on refresh
  useEffect(() => {
    const restoreWallet = async () => {
      const savedKey = localStorage.getItem("privateKey");
      if (!savedKey) return;

      const restoredWallet = new ethers.Wallet(savedKey);
      const bal = await provider.getBalance(restoredWallet.address);

      setWallet(restoredWallet);
      setBalance(ethers.formatEther(bal));
    };

    restoreWallet();
  }, []);

  // Create wallet
  const createWallet = async () => {
    const newWallet = ethers.Wallet.createRandom();
    localStorage.setItem("privateKey", newWallet.privateKey);

    setWallet(newWallet);

    const bal = await provider.getBalance(newWallet.address);
    setBalance(ethers.formatEther(bal));
  };

  // Send ETH
  const sendETH = async () => {
    if (!wallet || !toAddress || !amount) return;

    try {
      setLoading(true);
      const connectedWallet = wallet.connect(provider);

      const tx = await connectedWallet.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amount),
      });

      setTxHash(tx.hash);
      setTransactions((prev) => [
  {
    hash: tx.hash,
    from: wallet.address,
    to: toAddress,
    value: ethers.parseEther(amount),
  },
  ...prev,
]);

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
  

  // Transaction Explorer
  const fetchTransactions = async () => {
  if (!wallet) return;

  const latestBlock = await provider.getBlockNumber();
  const txs = [];

  for (let i = latestBlock; i > latestBlock - 20; i--) {
    const block = await provider.getBlock(i);

    if (!block?.transactions) continue;

    for (const txHash of block.transactions) {
      const tx = await provider.getTransaction(txHash);
      if (!tx) continue;

      if (
        tx.from?.toLowerCase() === wallet.address.toLowerCase() ||
        tx.to?.toLowerCase() === wallet.address.toLowerCase()
      ) {
        txs.push(tx);
      }
    }
  }

  setTransactions(txs);
};
  return (
    <div className="container">
      <h1>♦Crypto Wallet & Transaction Explorer</h1>

      <button className="primary" onClick={createWallet}>
        Generate Wallet
      </button>

      {wallet && (
        <div className="card">
          <p><b>Address:</b></p>
          <p className="mono">{wallet.address}</p>
          <p><b>Balance:</b> {balance} ETH</p>
        </div>
      )}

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

          <button className="primary" onClick={sendETH} disabled={loading}>
            {loading ? "Sending..." : "Send ETH"}
          </button>

          {txHash && <p className="mono">Tx: {txHash}</p>}
        </div>
      )}

      {wallet && (
        <div className="card">
          <h3>Transaction Explorer</h3>
          <button onClick={fetchTransactions}>Load Transactions</button>

          {transactions.map((tx, i) => (
            <div key={i} className="tx">
              <p className="mono">{tx.hash}</p>
              <p>{ethers.formatEther(tx.value)} ETH</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
