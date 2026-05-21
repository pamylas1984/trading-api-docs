# User & Assets

## Query User Info

```
GET /api/v1/users/{userId}
```

### Path Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `userId` | string | Currently the user's wallet address. Server trims and converts to lowercase. |

### Response `data`

| Field | Type | Description |
| --- | --- | --- |
| `userId` | string | User ID, currently equals wallet address. |
| `userAddress` | string | Wallet address. |

---

## Query Asset Portfolio

```
GET /api/v1/users/{userId}/balance
```

### Query Parameters

| Parameter | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `spenderAddress` | string | No | `0x000...000` | Spender address for allowance query. |

### Response `data`

| Field | Type | Description |
| --- | --- | --- |
| `chainId` | number | Chain ID. |
| `productType` | string | Product type. |
| `address` | string | User wallet address. |
| `mUsdBalance` | string | mUSD balance. |
| `tokenBalances` | array | Token balance list. |

### `tokenBalances` Item

| Field | Type | Description |
| --- | --- | --- |
| `address` | string | Token address. |
| `name` | string | Token name. |
| `symbol` | string | Token symbol. |
| `stockSymbol` | string / null | Stock symbol (stock tokens only). |
| `isStock` | boolean | Whether it's a stock token. |
| `decimals` | number | Token decimals. |
| `price` | number / null | Token price (stock tokens only). |
| `walletBalance` | string | Wallet balance (human-readable). |
| `walletAllowance` | string | Wallet allowance to spender (human-readable). |
| `exchangeBalance` | string | Exchange balance (human-readable). |
| `logoUrl` | string | Logo URL. |

---

## Query Positions

```
GET /api/v1/users/{userId}/positions
```

Same parameters as `/balance`. Returns `data` as a `tokenBalances` array.
