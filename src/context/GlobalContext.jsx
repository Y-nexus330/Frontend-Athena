import { createContext, useState, useEffect, useRef } from "react";
import { useAccount } from 'wagmi';

import { getFormattedDateStr } from "../utils/helper";

export const AuthContext = createContext();

export default function GlobalContext(props) {
	const { children } = props;

	const { address } = useAccount();

	const [walletAddress, setWalletAddress] = useState(null);
	const [network, setNetwork] = useState(null);
	const [usageCount, setUsageCount] = useState(0);
	const [openPanel, setOpenPanel] = useState(null);
	const [sideBarOpen, setSideBarOpen] = useState(false);
	const [plan, setPlan] = useState(null);
	const [newsData, setNewsData] = useState(null);

	const handleWalletConnect = (data) => {
		setNetwork(data.chain);
		setWalletAddress(data.account);
	}

	const IncreaseUsageCount = () => {
		const formattedDateStr = getFormattedDateStr();

		const localUsageCount = localStorage.getItem('usage');
		if (localUsageCount) {
			const storageUsage = JSON.parse(localUsageCount);
			
			if (storageUsage.date === formattedDateStr) {
				localStorage.setItem('usage', JSON.stringify({
					date: formattedDateStr,
					count: storageUsage.count + 1,
				}));
			} else {
				localStorage.setItem('usage', JSON.stringify({
					date: formattedDateStr,
					count: 1,
				}));
			}

			setUsageCount(storageUsage.count + 1);
		} else {
			localStorage.setItem('usage', JSON.stringify({
				date: formattedDateStr,
				count: 1,
			}));

			setUsageCount(1);
		}
	}

	return (
		<AuthContext.Provider
			value={{
				network,
				walletAddress,
				usageCount,
				openPanel,
				plan,
				sideBarOpen,
				newsData,
				setUsageCount,
				handleWalletConnect,
				setOpenPanel,
				IncreaseUsageCount,
				setPlan,
				setSideBarOpen,
				setNewsData,
			}}
		>
			{children}
		</AuthContext.Provider>
	)
}