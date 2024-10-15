import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import '@rainbow-me/rainbowkit/styles.css';

import {
  getDefaultConfig,
  RainbowKitProvider,
} from '@rainbow-me/rainbowkit';

import { WagmiProvider } from 'wagmi';

import {
  // mainnet,
  // polygon,
  // optimism,
  // arbitrum,
  // base,
  // bscTestnet
  // goerli
  sepolia
} from 'wagmi/chains';

import {
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";

import { DarkModeProvider } from "./context/DarkModeContext";

const config = getDefaultConfig({
  appName: 'Athena AI Chatbot DApp',
  projectId: import.meta.env.VITE_PROJECT_ID,
  chains: [sepolia], // [mainnet, polygon, optimism, arbitrum, base],
  ssr: false, // If your dApp uses server side rendering (SSR)
});

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.Fragment>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <DarkModeProvider>
            <App />
          </DarkModeProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.Fragment>,
)
