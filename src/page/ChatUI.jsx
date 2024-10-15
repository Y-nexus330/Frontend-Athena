import React, { useContext, useEffect, useState, useRef } from 'react';
import { Box } from "@mui/material";
import Sidebar from "./sidebar";
import ExtraPanel from './extra_panel';
import Chat from "./chat_interface";

import { getFormattedDateStr } from "../utils/helper";
import { AuthContext } from '../context/GlobalContext';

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
  const { setUsageCount } = useContext(AuthContext);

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
