function WalletProtocols() {
  return (
    <div className="card">
      <h3>📘 How This Wallet Works</h3>

      <ul style={{ lineHeight: "1.7" }}>
        <li>
          <b>One Wallet per User:</b>  
          This system creates a single non-custodial wallet for each user.
          Creating a new wallet will replace the existing one.
        </li>

        <li>
          <b>Private Key Responsibility:</b>  
          Your private key is generated and stored locally in your browser.
          If you lose it, the wallet cannot be recovered.
        </li>

        <li>
          <b>Transaction Protocol:</b>  
          All transactions are signed locally using your private key and
          broadcast directly to the Ethereum Sepolia test network.
        </li>

        <li>
          <b>Transaction History:</b>  
          Transactions initiated by this wallet are stored locally and
          displayed instantly. Each transaction can be verified on
          Sepolia Etherscan.
        </li>

        <li>
          <b>Test Network Only:</b>  
          This application uses Sepolia Testnet. No real money is involved.
        </li>
         <li>
          <b>Developer:</b>  
          Abbu Bhakar Siddik
        </li>
      </ul>
    </div>
  );
}

export default WalletProtocols;
