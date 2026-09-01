# Become a Zentro Validator

This guide explains how to set up a Zentro validator node and stake ZNTC to become an active validator.

---

## Prerequisites

Clone the validator repository:

```bash
git clone https://github.com/zentroscan/Become-Validator.git
cd Become-Validator
```

---

## 1. Create a Validator Account

Make the OpenEthereum binary executable:

```bash
chmod +x openethereum
```

Create a new validator account:

```bash
./openethereum account new --config ./node.toml
```

Example output:

```text
0x00aa39d30f0d20ff03a22ccfc30b7efbfca597c2
```

---

## 2. Configure `node.toml`

Copy the generated address into the `account` and `mining` sections of your `node.toml` file.

```toml
[account]
unlock = ["0x00aa39d30f0d20ff03a22ccfc30b7efbfca597c2"]
password = ["password"]

[mining]
force_sealing = true
engine_signer = "0x00aa39d30f0d20ff03a22ccfc30b7efbfca597c2"
reseal_on_txs = "none"
```

> **Note:** Replace the example address with the address generated on your machine.

---

## 3. Start the Validator Node

Run the validator node using:

```bash
./openethereum --config ./node.toml
```

---

# Staking ZNTC

To become an active validator, you must stake 20000 **ZNTC** by sending it from your **validator address** to the Zentro Consensus Contract.

## Consensus Contract

```text
0x617D8362243C34c3D6f0399998D855963Db03B3d
```

### Steps

1. Import your validator account into your preferred wallet (e.g. MetaMask).
2. Connect MetaMask to the Zentro network.
3. Send the required amount of **ZNTC** from your validator address to the Consensus Contract address.

---

## Keystore Location

Your validator account files are located at:

```text
/node/keys/zentro-blockchain/UTC--xxxx
```

Your password file is located at:

```text
/node.pwd
```

> **Important:** Keep your keystore and password file secure. Never share them publicly.

---

## Activation

After staking:

1. Wait for one validator cycle (approximately **48 hours**).
2. Your validator will become active at the beginning of the next cycle.

---

## Need Help?

If you encounter any issues while setting up your validator, please open an issue in this repository.
