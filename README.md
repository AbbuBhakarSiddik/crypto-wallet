# ♦ Crypto Wallet & Transaction Explorer

A simple, non-custodial cryptocurrency wallet built with React, Vite, and ethers.js. This application allows users to generate an Ethereum wallet, view their balance, send Ethereum (ETH) on the Sepolia Testnet, and track their local transaction history.
<img width="1393" height="850" alt="Screenshot 2026-06-19 191146" src="https://github.com/user-attachments/assets/ef724049-e38f-4309-ba41-9be9f29f17f4" />
<img width="1683" height="882" alt="Screenshot 2026-06-19 191233" src="https://github.com/user-attachments/assets/5b92fc53-1749-4f2b-b606-11fbefbdff8e" />

## 🌟 Features

- **Wallet Generation**: Creates a single, non-custodial wallet for the user using `ethers.Wallet.createRandom()`.
- **Local Storage**: The wallet's private key and transaction history are securely stored in the browser's `localStorage` to persist data across page reloads.
- **Sepolia Testnet Integration**: Uses Infura RPC to connect to the Ethereum Sepolia Testnet, so no real money is involved.
- **Check Balance**: Automatically fetches and displays the current ETH balance of the generated wallet.
- **Send ETH**: Allows users to transfer test ETH to any valid Ethereum address. Transactions are signed locally before being broadcasted.
- **Transaction History**: Keeps a local record of all outgoing transactions initiated from the wallet and provides direct links to verify them on Sepolia Etherscan.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Web3 Library**: [ethers.js (v6)](https://docs.ethers.org/v6/)
- **Network**: Ethereum Sepolia Testnet (via Infura)

## 📘 How It Works

1. **One Wallet per User**: This system creates a single non-custodial wallet for each user. Creating a new wallet will replace the existing one.
2. **Private Key Responsibility**: Your private key is generated and stored locally in your browser. If you lose it, the wallet cannot be recovered.
3. **Transaction Protocol**: All transactions are signed locally using your private key and broadcast directly to the Ethereum Sepolia test network.
4. **Transaction History**: Transactions initiated by this wallet are stored locally and displayed instantly. Each transaction can be verified on Sepolia Etherscan.
5. **Test Network Only**: This application uses Sepolia Testnet. No real money is involved. You can get test ETH from a Sepolia faucet.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd crypto-wallet
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local server address (usually `http://localhost:5173`).

## ⚠️ Disclaimer

This is a minimal educational project built for the Sepolia Testnet. **Do not use this wallet or its private keys on the Ethereum Mainnet** with real funds, as the private keys are stored in plaintext in the browser's local storage which is not suitable for high-security production environments.
