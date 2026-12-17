# Algoritmo de Rebalanceo

## Entradas

- `stocks`: mapa de acciones con su precio actual (`symbol -> { price }`).
- `positions`: posiciones actuales del portafolio (`[{ symbol, quantity, averagePrice }]`).
- `rebalanceDraft`: distribución objetivo que suma `100%` (`[{ symbol, targetPercent }]`).

## Salida

- `operations`: lista de operaciones de compra o venta (`[{ symbol, action: 'buy' | 'sell', amount }]`).

## Pseudocódigo

```text
FUNCION rebalance(stocks, positions, rebalanceDraft):

  // 1. Calcular el valor actual de cada posición y el valor total del portafolio
  positionValues = {}
  totalValue = 0

  PARA CADA position EN positions:
    stock = stocks[position.symbol]
    currentValue = position.quantity * stock.price
    positionValues[position.symbol] = currentValue
    totalValue = totalValue + currentValue

  // 2. Calcular cuánto comprar o vender para cada activo del objetivo
  operations = []

  PARA CADA item EN rebalanceDraft:
    currentValue = positionValues[item.symbol] o 0
    targetValue = totalValue * (item.targetPercent / 100)
    diff = targetValue - currentValue

    SI diff == 0:
      CONTINUAR

    SI diff > 0:
      action = "buy"
    SI NO:
      action = "sell"

    operations.agregar({
      symbol: item.symbol,
      action: action,
      amount: valorAbsoluto(diff)
    })

  RETORNAR operations
```

## Ejemplo

- **Entrada:**
  - `positions`: `TSLA` (`10 × $250 = $2,500`) y `MSFT` (`5 × $420 = $2,100`) → `totalValue = $4,600`.
  - `rebalanceDraft`: `TSLA: 50%`, `MSFT: 50%`.
- **Cálculo:**
  - `TSLA`: `targetValue = $2,300` → `diff = $2,300 - $2,500 = -$200` → **Vender `$200`**.
  - `MSFT`: `targetValue = $2,300` → `diff = $2,300 - $2,100 = +$200` → **Comprar `$200`**.
- **Salida:**
  - `[{ symbol: "TSLA", action: "sell", amount: 200 }, { symbol: "MSFT", action: "buy", amount: 200 }]`
