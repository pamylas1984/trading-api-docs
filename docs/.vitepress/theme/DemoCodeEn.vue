<template>
  <div class="demo-app">
    <div class="demo-tabs">
      <button class="demo-tab" :class="{ active: activeTab === 'hmac' }" @click="activeTab = 'hmac'">HMAC Signature</button>
      <button class="demo-tab" :class="{ active: activeTab === 'eip712' }" @click="activeTab = 'eip712'">EIP-712 Signature</button>
      <button class="demo-tab" :class="{ active: activeTab === 'order' }" @click="activeTab = 'order'">Order Request</button>
    </div>

    <!-- HMAC Signature Tab -->
    <div v-show="activeTab === 'hmac'" class="demo-panel">
      <div class="demo-grid">
        <div class="demo-field">
          <label>HTTP Method</label>
          <select v-model="hmac.method">
            <option>GET</option>
            <option>POST</option>
            <option>DELETE</option>
          </select>
        </div>
        <div class="demo-field">
          <label>API Path</label>
          <input v-model="hmac.path" />
        </div>
        <div class="demo-field">
          <label>API Secret</label>
          <input v-model="hmac.secret" type="password" />
        </div>
        <div class="demo-field">
          <label>Timestamp (ms)</label>
          <input v-model.number="hmac.ts" type="number" />
        </div>
        <div class="demo-field">
          <label>Nonce (UUID)</label>
          <input v-model="hmac.nonce" />
        </div>
        <div class="demo-field">
          <label>Chain ID</label>
          <select v-model="hmac.chain">
            <option value="1">1 - Ethereum Mainnet</option>
            <option value="143">143 - Monad Mainnet</option>
            <option value="11155111">11155111 - Ethereum Sepolia</option>
            <option value="10143">10143 - Monad Testnet</option>
            <option value="84532">84532 - Base Sepolia</option>
          </select>
        </div>
        <div class="demo-field">
          <label>Product Type</label>
          <select v-model="hmac.product">
            <option>Anchored</option>
            <option>MondayTrade</option>
          </select>
        </div>
        <div class="demo-field full">
          <label>Request Body (JSON)</label>
          <textarea v-model="hmac.body" rows="4"></textarea>
        </div>
        <div class="demo-actions">
          <button class="demo-btn demo-btn-primary" @click="computeHMAC()">Compute Signature</button>
          <button class="demo-btn demo-btn-secondary" @click="copyHMAC()">Copy cURL</button>
        </div>
        <div v-if="hmacResult" class="demo-result">
          <h4>Signature Payload</h4>
          <pre>{{ hmacResult.payload }}</pre>
          <h4>Signature (x-api-sign)</h4>
          <pre class="sig">{{ hmacResult.signature }}</pre>
          <h4>Full HTTP Headers</h4>
          <pre>{{ hmacResult.headers }}</pre>
        </div>
      </div>
    </div>

    <!-- EIP-712 Signature Tab -->
    <div v-show="activeTab === 'eip712'" class="demo-panel">
      <div class="demo-grid">
        <div class="demo-field full">
          <label>signPayload (from /1ct/prepare)</label>
          <textarea v-model="eip712Payload" rows="16"></textarea>
        </div>
        <div class="demo-field full">
          <p class="hint">
            EIP-712 signing requires wallet support (e.g., MetaMask) and cannot be simulated in the browser. Use the payload above for frontend integration. See the Node.js Example for the complete signing implementation.
          </p>
        </div>
        <div class="demo-field full">
          <button class="demo-btn demo-btn-secondary" @click="copyEIP712Code()">Copy ethers v6 Code</button>
        </div>
      </div>
    </div>

    <!-- Order Request Tab -->
    <div v-show="activeTab === 'order'" class="demo-panel">
      <div class="demo-grid">
        <div class="demo-field">
          <label>Order Side</label>
          <select v-model="order.side">
            <option>Buy</option>
            <option>Sell</option>
          </select>
        </div>
        <div class="demo-field">
          <label>Order Type</label>
          <select v-model="order.type">
            <option>Market</option>
            <option>Limit</option>
          </select>
        </div>
        <div class="demo-field">
          <label>Stock Address</label>
          <input v-model="order.stock" />
        </div>
        <div class="demo-field">
          <label>Deadline (Unix seconds)</label>
          <input v-model.number="order.deadline" type="number" />
        </div>
        <div class="demo-field" v-show="order.type === 'Market' || order.side === 'Buy'">
          <label>{{ order.side === 'Buy' ? 'Notional' : 'Quantity' }}</label>
          <input v-model="order.notional" />
        </div>
        <div class="demo-field" v-show="order.type === 'Limit'">
          <label>Quantity</label>
          <input v-model="order.quantity" />
        </div>
        <div class="demo-field" v-show="order.type === 'Limit'">
          <label>Price</label>
          <input v-model="order.price" />
        </div>
        <div class="demo-field" v-show="order.type === 'Limit'">
          <label>Time in Force</label>
          <select v-model="order.tif">
            <option>DAY</option>
            <option>GTC</option>
            <option>IOC</option>
            <option>FOK</option>
          </select>
        </div>
        <div class="demo-actions">
          <button class="demo-btn demo-btn-primary" @click="buildOrder()">Generate Request</button>
        </div>
        <div v-if="orderResult" class="demo-result">
          <h4>Request Body</h4>
          <pre>{{ orderResult.body }}</pre>
          <h4>cURL</h4>
          <pre>{{ orderResult.curl }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const activeTab = ref('hmac')

const hmac = reactive({
  method: 'POST',
  path: '/api/v1/orders/calldata',
  secret: 'your-api-secret-here',
  ts: Date.now(),
  nonce: crypto.randomUUID(),
  chain: '143',
  product: 'Anchored',
  body: '{"stockAddress":"0x0000000000000000000000000000000000000001","side":"Buy","type":"Market","notional":"10","deadline":1893456000}'
})

const hmacResult = ref(null)

async function hmacSHA256(secret, message) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('')
}

async function computeHMAC() {
  const payload = `${hmac.method}\n${hmac.path}\n${hmac.ts}\n${hmac.nonce}\n${hmac.body}`
  const signature = await hmacSHA256(hmac.secret, payload)
  hmacResult.value = {
    payload,
    signature,
    headers: JSON.stringify({
      'x-api-key': 'your-api-key',
      'x-api-ts': String(hmac.ts),
      'x-api-nonce': hmac.nonce,
      'x-api-sign': signature,
      'x-api-chain-id': hmac.chain,
      'x-api-p': hmac.product
    }, null, 2)
  }
}

function copyHMAC() {
  const fullUrl = `https://rwa-api.anchored.finance/rwa/trading${hmac.path}`
  const cmd = `curl -X ${hmac.method} "${fullUrl}" \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: $API_KEY" \\\n  -H "x-api-ts: $(date +%s%3N)" \\\n  -H "x-api-nonce: $(uuidgen)" \\\n  -H "x-api-sign: <computed-signature>" \\\n  -H "x-api-chain-id: ${hmac.chain}" \\\n  -H "x-api-p: ${hmac.product}"${hmac.body ? ` \\\n  -d '${hmac.body}'` : ''}`
  navigator.clipboard.writeText(cmd)
}

const eip712Payload = ref(`{
  "domain": {
    "name": "OneClickRouter",
    "version": "1",
    "chainId": 10143,
    "verifyingContract": "0x1111111111111111111111111111111111111111"
  },
  "types": {
    "Delegate": [
      { "name": "user", "type": "address" },
      { "name": "delegatee", "type": "address" },
      { "name": "nonce", "type": "uint64" },
      { "name": "deadline", "type": "uint32" }
    ]
  },
  "primaryType": "Delegate",
  "message": {
    "user": "0x3333333333333333333333333333333333333333",
    "delegatee": "0x2222222222222222222222222222222222222222",
    "nonce": 0,
    "deadline": 1893456000
  }
}`)

function copyEIP712Code() {
  const code = `import { Wallet } from "ethers";

const prepareResponse = ${eip712Payload.value};

const { signPayload, deadline } = prepareResponse;
const wallet = new Wallet(process.env.USER_PRIVATE_KEY);

if (wallet.address.toLowerCase() !== signPayload.message.user.toLowerCase()) {
  throw new Error("signer address must match signPayload.message.user");
}

const signature = await wallet.signTypedData(
  { ...signPayload.domain, chainId: BigInt(signPayload.domain.chainId) },
  { Delegate: signPayload.types.Delegate },
  {
    ...signPayload.message,
    nonce: BigInt(signPayload.message.nonce),
    deadline: BigInt(signPayload.message.deadline),
  }
);

console.log({ signature, deadline });`
  navigator.clipboard.writeText(code)
}

const order = reactive({
  side: 'Buy',
  type: 'Market',
  stock: '0x0000000000000000000000000000000000000001',
  deadline: 1893456000,
  notional: '10',
  quantity: '1.25',
  price: '180.50',
  tif: 'DAY'
})

const orderResult = ref(null)

function buildOrder() {
  const body = { stockAddress: order.stock, side: order.side, type: order.type, deadline: Number(order.deadline) }

  if (order.type === 'Market') {
    if (order.side === 'Buy') {
      body.notional = order.notional
    } else {
      body.quantity = order.notional
    }
  } else {
    body.quantity = order.quantity
    body.price = order.price
    body.timeInForce = order.tif
  }

  const bodyStr = JSON.stringify(body, null, 2)
  const fullUrl = 'https://rwa-api.anchored.finance/rwa/trading/api/v1/orders/calldata'
  orderResult.value = {
    body: bodyStr,
    curl: `curl -X POST "${fullUrl}" \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: $API_KEY" \\\n  -H "x-api-ts: $(date +%s%3N)" \\\n  -H "x-api-nonce: $(uuidgen)" \\\n  -H "x-api-sign: <computed-signature>" \\\n  -H "x-api-chain-id: 10143" \\\n  -H "x-api-p: Anchored" \\\n  -d '${JSON.stringify(body)}'`
  }
}
</script>

<style scoped>
.demo-app { margin: 16px 0; }
.demo-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 0;
}
.demo-tab {
  padding: 8px 16px;
  cursor: pointer;
  border: 1px solid var(--vp-c-divider);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 14px;
  transition: all 0.2s;
}
.demo-tab.active {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.demo-panel {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-top: none;
  border-radius: 0 0 8px 8px;
  padding: 20px;
}
.demo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (max-width: 768px) {
  .demo-grid { grid-template-columns: 1fr; }
}
.demo-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.demo-field label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.demo-field input, .demo-field select, .demo-field textarea {
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.demo-field input:focus, .demo-field select:focus, .demo-field textarea:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}
.demo-field textarea { min-height: 60px; resize: vertical; font-size: 12px; }
.demo-field.full { grid-column: 1 / -1; }
.demo-actions { grid-column: 1 / -1; display: flex; gap: 8px; margin-top: 8px; }
.demo-btn {
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}
.demo-btn-primary { background: var(--vp-c-brand-1); color: #fff; }
.demo-btn-secondary { background: var(--vp-c-bg); color: var(--vp-c-text-1); border: 1px solid var(--vp-c-divider); }
.demo-result { margin-top: 16px; grid-column: 1 / -1; }
.demo-result h4 { margin: 0 0 8px; font-size: 14px; color: var(--vp-c-text-2); }
.demo-result pre {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 16px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.6;
}
.demo-result pre.sig { color: var(--vp-c-brand-1); word-break: break-all; }
.hint { font-size: 13px; color: var(--vp-c-text-2); margin: 0; }
</style>
