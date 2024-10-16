import React, { useContext, useEffect, useState, useRef } from 'react';
import { Box } from "@mui/material";
import Sidebar from "./sidebar";
import ExtraPanel from './extra_panel';
import Chat from "./chat_interface";

import { getFormattedDateStr } from "../utils/helper";
import getUsageCount from '../utils/getUsageCount';

import { useGlobalContext } from '../context/GlobalContext';

import { styled } from '@mui/material/styles';

const MainContainer = styled((props) => (
  <Box {...props} />
))(({ theme }) => ({
  display: "flex", 
  height: "100vh",
  backgroundColor: '#F2EFEA',
  ...theme.applyStyles('dark', {
    backgroundColor: '#030718',
  }),
}));

const ChatUI = () => {
  const { network, walletAddress, setUsageCount } = useGlobalContext();

  const initRef = useRef(false);

  const fetchUsageCount = async () => {
    const usageCount = await getUsageCount(network, walletAddress);
    console.log(usageCount);
    
    setUsageCount(usageCount);
  }

  useEffect(() => {
    if (network && walletAddress) {
      fetchUsageCount();
    }
  }, [network, walletAddress])

  return (
    <MainContainer 
      className="font-custom relative"
    >
      <Sidebar />

      <Box
        id="panel_container"
        sx={{
          display: "flex",
          position: { xs: "initial", md: "relative" },
          flexDirection: "column",
          width: "100%",
          padding: { xs: 2, sm: 2, md: 4 }
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexGrow: 1,
          }}
        >
          <Chat />
        </Box>

      </Box>

      <ExtraPanel />
    </MainContainer>
  );
};

export default ChatUI;
