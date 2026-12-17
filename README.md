# Portfolio Rebalancer

Portfolio Rebalancer is a mobile and web app built with React Native and Expo that lets you visualize a stock portfolio, define a target allocation, and calculate in seconds which assets to buy or sell to rebalance it.

Designed to make rebalancing simple and transparent: fine-tune target percentages with exact decimal precision, add new stocks from a local catalog of 100 tickers, review the exact buy and sell operations, and apply the rebalance instantly — running 100% locally with no backend or extra setup required.

To understand the step-by-step logic behind the calculation, see [`algorithm.md`](./algorithm.md).

This project was built using **Devin** (AI). If you want to read the full conversation used to build this system, you can see it in [`ai-conversation.md`](./ai-conversation.md).

## Run Locally

### Requirements

- Node.js (v18 or higher)
- npm

### Steps

1. Clone the repository:

```bash
git clone https://github.com/kmilo8346/portfolio-rebalancer.git
cd portfolio-rebalancer
```

2. Install dependencies:

```bash
npm install
```

3. Start the app on the web:

```bash
npx expo start --web
```

You can also start the Expo dev server to open it on iOS or Android with **Expo Go**:

```bash
npx expo start
```

## Try It Live

You can see and try the app running directly in your browser or on your phone with Expo Go using Expo Snack:

- [Open Portfolio Rebalancer on Expo Snack](https://snack.expo.dev/@kmilo8346/portfolio-rebalancer)

---

Made with love by [@kmilo8346](https://github.com/kmilo8346).
