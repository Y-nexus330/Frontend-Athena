export const networkDetails = {
	Ethereum: {
		chainName: 'Goerli',
		rpcUrl: 'https://eth-goerli.public.blastapi.io', //'https://ethereum-goerli-rpc.publicnode.com',
		currencyName: 'Ether',
		currencySymbol: 'ETH',            
		currencyDecimals: 18,
		blockExplorerUrls: 'https://goerli.etherscan.io',
		coinId: 'ethereum',
	},
	Polygon: {
		chainName: 'Polygon Mumbai',
		rpcUrl: 'https://polygon-testnet.public.blastapi.io', //'https://rpc-mumbai.maticvigil.com',
		currencyName: 'MATIC',
		currencySymbol: 'MATIC',
		currencyDecimals: 18,
		blockExplorerUrls: 'https://mumbai.polygonscan.com',
		coinId: 'matic-network',
	},
	Arb: {
		chainName: 'Arbitrum Sepolia',
		rpcUrl: 'https://endpoints.omniatech.io/v1/arbitrum/sepolia/public', //'https://arbitrum-sepolia.blockpi.network/v1/rpc/public ',
		currencyName: 'Ether',
		currencySymbol: 'ETH',
		currencyDecimals: 18,
		blockExplorerUrls: 'https://sepolia-explorer.arbitrum.io',
		coinId: 'ethereum',
	},
	BSC: {
		chainName: 'BSC Testnet',
		rpcUrl: 'https://bsc-testnet.public.blastapi.io', //'https://data-seed-prebsc-1-s1.binance.org:8545/',
		currencyName: 'Binance',
		currencySymbol: 'tBNB',
		currencyDecimals: 18,
		blockExplorerUrls: 'https://testnet.bscscan.com',
		coinId: 'binancecoin',
	},
	Avalanche: {
		chainName: 'Avalanche Fuji Testnet',
		rpcUrl: 'https://api.avax-test.network/ext/bc/C/rpc',
		currencyName: 'AVAX',
		currencySymbol: 'AVAX',
		currencyDecimals: 18,
		blockExplorerUrls: 'https://testnet.snowtrace.io',
		coinId: 'avalanche-2',
	}
}

export default function getNetworkDetails(network) {
	if (network === "Ethereum") {
		return networkDetails.Ethereum;
	} else if (network === 'Polygon') {
		return networkDetails.Polygon;
	} else if (network === 'Arb') {
		return networkDetails.Arb;
	} else if (network === 'BSC') {
		return networkDetails.BSC;
	} else if (network === 'Avalanche') {
		return networkDetails.Avalanche;
	}
}

