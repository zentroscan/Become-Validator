const fs = require('fs');
const Wallet = require('ethereumjs-wallet').default;

// Path to the keystore file
const keystorePath = './keystore/keystore.json';
const password = "demo123"; // The password used to encrypt the keystore

// Read and parse the UTC file
const keystore = JSON.parse(fs.readFileSync(keystorePath, 'utf8'));

(async () => {
  try {
    const wallet = await Wallet.fromV3(keystore, password);
    const privateKey = wallet.getPrivateKey().toString('hex');
    console.log('Private Key:', privateKey);
  } catch (err) {
    console.error('Error decrypting keystore:', err.message);
  }
})();