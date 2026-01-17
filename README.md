
# 🌊 Blue Carbon Registry  
### Decentralized Environmental Data Verification (Hybrid Blockchain)

A hybrid blockchain system for anchoring and verifying **Blue Carbon (Mangrove) environmental data**.  
This platform enables field officers to securely record ecological data while ensuring long-term integrity using the Ethereum blockchain.

---

## 🚀 Project Overview

Environmental data is highly sensitive and vulnerable to post-collection manipulation.  
This system prevents tampering by using a **Dual-Layer (Hybrid) Architecture**:

### 🔐 1. Off-Chain Layer — Data Collection
- **Users:** Field Rangers / Environmental Officers  
- **Purpose:** Secure capture of sensitive data  
- **Stored Data:**  
  - GPS coordinates  
  - Mangrove species  
  - Tree count  
  - Site images  
- **Storage:** Local SQL database  
- **Tech Stack:**  
  - Python (Flask)  
  - SQLite  
  - HTML + Tailwind CSS  

---

### ⛓️ 2. On-Chain Layer — Trust & Verification
- **Users:** Auditors, Researchers, Public Verifiers  
- **Purpose:** Proof of integrity, not storage  
- **On-Chain Data:** Cryptographic **Keccak-256 hash** only  
- **Guarantee:** Confirms data has not been altered since submission  
- **Tech Stack:**  
  - Solidity  
  - Ethers.js  
  - Ethereum Sepolia Testnet  

---

## 📂 Project Structure

```

blue-carbon-registry/
│
├── app.py                      # Flask backend (both portals)
├── blue_carbon.db               # Local SQLite database
│
├── contracts/
│   └── SimpleHashStorage.sol    # Smart contract (Sepolia)
│
├── templates/
│   ├── index.html               # Field Submission Portal
│   └── blockchain.html          # Public Verification Vault
│
└── README.md

````

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/luminz157/blue-carbon-registry.git
cd blue-carbon-registry
````

### 2️⃣ Install Dependencies

Ensure Python is installed, then run:

```bash
pip install flask
```

### 3️⃣ Run the Application

```bash
python app.py
```

The server will start at:

```
http://127.0.0.1:5000
```

---

## 🖥️ How to Use

Once the server is running, two independent portals are available.

---

### 🌱 Portal 1: Field Submission (Data Entry)

* **URL:**

  ```
  http://127.0.0.1:5000/
  ```
* **Action:**
  Field officers enter mangrove site data (location, species, tree count).
* **Result:**

  * Data is stored locally
  * A unique **Keccak-256 hash** is generated

  ```
  Example: 0x123abc...
  ```

---

### 🔍 Portal 2: Verification Vault (Blockchain)

* **URL:**

  ```
  http://127.0.0.1:5000/blockchain
  ```

* **Anchor (Mint):**

  * Connect MetaMask
  * Paste the generated hash
  * Anchor it permanently on Ethereum

* **Verify:**

  * Paste any hash
  * Instantly confirm whether it exists on-chain

No raw environmental data is ever exposed.

---

## 🔗 Blockchain Details

* **Network:** Ethereum Sepolia Testnet
* **Smart Contract:** `SimpleHashStorage.sol`
* **Contract Address:**

```
0x667d9267b6aa6bf8bcef057f9b621240ee0c0389
```

* **Status:** Live & Deployed ✅

---

## 🛡️ Privacy & Security

Sensitive environmental data (exact GPS locations of endangered ecosystems, raw imagery) **never leaves the local server**.

Only a cryptographic **Integrity Hash** is stored on-chain, ensuring:

* Tamper resistance
* Public auditability
* Data confidentiality

---

## 🧠 Core Principle

> **Blockchain is used for verification, not storage.**
> Trust is decentralized. Data remains private.

```

