# Rebalancing Algorithm

## Inputs

- `stocks`: map of stocks with their current price (`symbol -> { price }`).
- `positions`: current portfolio holdings (`[{ symbol, quantity, averagePrice }]`).
- `rebalanceDraft`: target allocation summing to `100%` (`[{ symbol, targetPercent }]`).

## Output

- `operations`: list of buy or sell operations (`[{ symbol, action: 'buy' | 'sell', amount }]`).

## Pseudocode

```text
FUNCTION rebalance(stocks, positions, rebalanceDraft):

  // 1. Compute the current value of each position and the total portfolio value
  positionValues = {}
  totalValue = 0

  FOR EACH position IN positions:
    stock = stocks[position.symbol]
    currentValue = position.quantity * stock.price
    positionValues[position.symbol] = currentValue
    totalValue = totalValue + currentValue

  // 2. Compute how much to buy or sell for each target asset
  operations = []

  FOR EACH item IN rebalanceDraft:
    currentValue = positionValues[item.symbol] or 0
    targetValue = totalValue * (item.targetPercent / 100)
    diff = targetValue - currentValue

    IF diff == 0:
      CONTINUE

    IF diff > 0:
      action = "buy"
    ELSE:
      action = "sell"

    operations.append({
      symbol: item.symbol,
      action: action,
      amount: abs(diff)
    })

  RETURN operations
```

## Example

- **Input:**
  - `positions`: `TSLA` (`10 × $250 = $2,500`) and `MSFT` (`5 × $420 = $2,100`) → `totalValue = $4,600`.
  - `rebalanceDraft`: `TSLA: 50%`, `MSFT: 50%`.
- **Calculation:**
  - `TSLA`: `targetValue = $2,300` → `diff = $2,300 - $2,500 = -$200` → **Sell `$200`**.
  - `MSFT`: `targetValue = $2,300` → `diff = $2,300 - $2,100 = +$200` → **Buy `$200`**.
- **Output:**
  - `[{ symbol: "TSLA", action: "sell", amount: 200 }, { symbol: "MSFT", action: "buy", amount: 200 }]`
