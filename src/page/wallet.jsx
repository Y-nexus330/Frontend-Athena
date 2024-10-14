import React, { useContext, useEffect } from "react";
import { Button } from "@mui/material";
import walletIcon from "../assets/wallet.png";

import { useAccount } from "wagmi";
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { conciseAddress } from "../utils/helper";

import { AuthContext } from '../context/GlobalContext';

const ConnectWalletButton = ({ handleWalletConnect }) => {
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
        const ready = mounted ;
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
                    alt="Example"
                    style={{ width: "22px", height: "22px", opacity: "80%" }}
                  />
                }
                variant="outlined"
                color="primary"
                sx={{
                  borderRadius: "8px",
                  borderColor: `rgba(0,0,0,0.4)`,
                  borderWidth: "2px",
                  color: "black",
                  backgroundColor: "transparent",
                  textTransform: "none",
                  fontWeight: "bold",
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
                  style={{ width: "22px", height: "22px" }}
                />
              }
              variant="outlined"
              color="primary"
              sx={{
                borderRadius: "50px",
                borderColor: "black",
                borderWidth: "2px",
                color: "black",
                backgroundColor: "transparent",
                textTransform: "none",
                fontWeight: "bold",
                "&:hover": {
                  borderColor: "black",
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
