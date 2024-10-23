import { createContext, useState, useContext } from "react";

import axios from "axios";
import { isMobile, browserName, osName } from 'react-device-detect';

const GlobalContext = createContext();

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);

  if (!context) {
    throw new Error('useGlobalContext must be used within an GlobalContextProvider');
  }

  return context;
};

export default function GlobalContextProvider(props) {
	const { children } = props;

	const [walletAddress, setWalletAddress] = useState(null);
	const [network, setNetwork] = useState(null);
	const [usageCount, setUsageCount] = useState(0);
	const [openPanel, setOpenPanel] = useState(null);
	const [sideBarOpen, setSideBarOpen] = useState(false);
	const [plan, setPlan] = useState(null);
	const [newsData, setNewsData] = useState(null);
	const [sessionId, setSessionId] = useState(null);
	const [recentSessionId, setRecentSessionId] = useState(null);
	const [recentQueries, setRecentQueries] = useState([]);

	const saveLogin = async (data) => {
		try {
			// Get ip address
			const ipResponse = await axios.get(`https://api.ipify.org?format=json`);

			// Get device information
			const deviceInfo = {
				ip: ipResponse.data.ip,
				browser: browserName,
				os: osName,
				isMobile: isMobile
			};

			const apiUrl = import.meta.env.VITE_API_URL;
			const response = await axios.post(apiUrl + 'login', { 
				address: data.account,
				device: JSON.stringify(deviceInfo)
			});
			
			if (response.data.success && response.data.data.login) {
				setSessionId(response.data.data.login)
			}	
		} catch (error) {
			console.error(error);
		}
	}

	const handleWalletConnect = (data) => {
		setNetwork(data.chain);
		setWalletAddress(data.account);

		if (data.chain && data.account) {
			saveLogin(data);
		} else {
			setSessionId(null);
		}
	}

	const increaseUsageCount = () => {
		setUsageCount(usageCount + 1);
	}

	return (
		<GlobalContext.Provider
			value={{
				network,
				walletAddress,
				usageCount,
				openPanel,
				plan,
				sideBarOpen,
				newsData,
				sessionId,
				recentSessionId,
				recentQueries,
				setUsageCount,
				handleWalletConnect,
				setOpenPanel,
				increaseUsageCount,
				setPlan,
				setSideBarOpen,
				setNewsData,
				setSessionId,
				setRecentSessionId,
				setRecentQueries
			}}
		>
			{children}
		</GlobalContext.Provider>
	)
}