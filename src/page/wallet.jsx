import React, { useContext, useEffect } from "react";
import { Button } from "@mui/material";
import walletIcon from "../assets/wallet.png";

import { useAccount } from "wagmi";
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { conciseAddress } from "../utils/helper";

import { AuthContext } from '../context/GlobalContext';
import { useDarkMode } from "../context/DarkModeContext";

const ConnectWalletButton = ({ handleWalletConnect }) => {
  const { darkMode } = useDarkMode();

  const { plan } = useContext(AuthContext);
  const { address, chain } = useAccount();

  useEffect(() => {
    if (address && chain) {
      handleWalletConnect({
        account: address,
        chain: chain
      });
    } else {
      handleWalletConnect({
        account: null,
        chain: null
      });
    }
  }, [address, chain])

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        mounted,
      }) => {
        // Note: If your app doesn't use authentication, you
        // can remove all 'authenticationStatus' checks
        const ready = mounted;
        const connected = ready && account && chain 

        return (
        <div className='connect'
          {...(!ready && {
            'aria-hidden': true,
            'style': {
              opacity: 0,
              pointerEvents: 'none',
              userSelect: 'none',
            },
          })}
        >
          {(() => {
          if (!connected) {
            return (
              <Button
                onClick={openConnectModal}
                startIcon={
                  <img
                    src={walletIcon}
                    alt="wallet"
                    style={{
                      width: "22px", 
                      height: "22px", 
                      opacity: "80%",
                      filter: darkMode ? "invert(1)" : "unset"
                    }}
                  />
                }
                variant="outlined"
                color="primary"
                sx={{
                  borderRadius: "8px",
                  borderColor: darkMode ? `rgba(255,255,255,0.4)` : `rgba(0,0,0,0.4)`,
                  borderWidth: "2px",
                  color: darkMode ? "white" : "black",
                  backgroundColor: "transparent",
                  textTransform: "none",
                  fontWeight: "500",
                  "&:hover": {
                    borderColor: `rgba(0,0,0,0.4)`,
                    borderWidth: "2px",
                  },
                }}
              >
                Connect Wallet
              </Button>
            );
          }

          return (
            <Button
              onClick={openAccountModal}
              startIcon={
                <img
                  src={walletIcon}
                  alt="Example"
                  style={{ 
                    width: "22px", 
                    height: "22px",
                    opacity: "80%",
                    filter: darkMode ? "invert(1)" : "unset"
                  }}
                />
              }
              variant="outlined"
              color="primary"
              sx={{
                borderRadius: "50px",
                borderColor: darkMode ? `rgba(255,255,255,0.4)` : `rgba(0,0,0,0.4)`,
                borderWidth: "2px",
                color: darkMode ? "white" : "black",
                backgroundColor: "transparent",
                textTransform: "none",
                fontWeight: "500",
                "&:hover": {
                  borderColor: `rgba(0,0,0,0.4)`,
                  borderWidth: "2px",
                },
              }}
            >
              { conciseAddress(address) } 
              { plan && ` (${plan.title}) ` }
              { chain && chain.iconUrl && 
                <img className="ml-2" src={chain.iconUrl} />
              }
            </Button>
          );
          })()}
        </div>
        );
      }}
    </ConnectButton.Custom>
  );
};

export default ConnectWalletButton;
