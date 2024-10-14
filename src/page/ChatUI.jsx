import React, { useContext, useEffect, useState, useRef } from 'react';
import { Box } from "@mui/material";
import Sidebar from "./sidebar";
import ExtraPanel from './extra_panel';
import ConnectWalletButton from "./wallet";
import Chat from "./chat_interface";

import { getFormattedDateStr } from "../utils/helper";
import { AuthContext } from '../context/GlobalContext';

const ChatUI = () => {
  const { handleWalletConnect, setUsageCount } = useContext(AuthContext);

  const initRef = useRef(false);

  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      const localUsageCount = localStorage.getItem('usage');

      if (localUsageCount) {
        const storageUsage = JSON.parse(localUsageCount);
        setUsageCount(parseInt(storageUsage.count));
      } else {
        const formattedDateStr = getFormattedDateStr();
        localStorage.setItem('usage', JSON.stringify({
          date: formattedDateStr,
          count: 0,
        }));
        setUsageCount(0);
      }
    }
  }, [])

  return (
    <Box sx={{ display: "flex", height: "100vh" }} className="font-custom relative">

      <Sidebar />

      <Box
        id="panel_container"
        sx={{
          display: "flex",
          position: { xs: "initial", md: "relative" },
          flexDirection: "column",
          width: "100%",
          padding: 2,
        }}
      >

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            width: { xs: "100%", sm: "98%", md: "98%", lg: "88%", xl: "86%" },
            paddingRight: { xs: 1, sm: 2 },
          }}
        >
          <ConnectWalletButton handleWalletConnect={handleWalletConnect} />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexGrow: 1,
            paddingRight: { xs: 1, sm: 2 },
          }}
        >
          <Chat />
        </Box>

      </Box>

      <ExtraPanel />

    </Box>
  );
};

export default ChatUI;
