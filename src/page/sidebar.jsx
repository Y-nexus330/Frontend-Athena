import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Avatar,
  IconButton,
  Drawer,
} from "@mui/material";
import ChatIcon from "../assets/dh.png";
import BusinessIcon from "../assets/briefcase.png";
import Galaxy from "../assets/sidebar-back-galaxy.png";

import NewsIcon from "../assets/newspaper.png";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../assets/athena-dapp-logo.png";
import CustomSwitch from "../components/switch";

import { useGlobalContext } from '../context/GlobalContext';
import { useDarkMode } from "../context/DarkModeContext";

const Sidebar = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { 
    openPanel, 
    setOpenPanel, 
    sideBarOpen, 
    setSideBarOpen, 
    walletAddress,
    recentSessionId,
    setRecentSessionId,
    recentQueries,
    setRecentQueries
  } = useGlobalContext();

  const [openSetting, setOpenSetting] = React.useState(false);

  const toggleDrawer = (open) => () => {
    setSideBarOpen(open);
  };

  const openNewsMesh = () => {
    setOpenPanel('news');
  }

  const openPortfolio = () => {
    setOpenPanel('portfolio');
  }

  const switchOpenSetting = () => {
    setOpenSetting(!openSetting);
  }

  const switchDarkMode = () => {
    toggleDarkMode();
  }

  const initRef = useRef(false);

  const groupByLoginId = (items) => {
    return items.reduce((groups, item) => {
      const login_id = item.login_id;
      if (!groups[login_id]) {
        groups[login_id] = [];
      }

      groups[login_id].push(item);
      return groups;
    }, {})
  }

  const fetchRecentQueries = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      // Get ip address
			const ipResponse = await axios.get(`https://api.ipify.org?format=json`);

      const response = await axios.post(apiUrl + 'recent', { 
        address: walletAddress,
        ip: ipResponse.data.ip,
      });
      
      if (response.data.success) {
        const data = response.data.data;
        const grouped = groupByLoginId(data);

        setRecentQueries(grouped);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (initRef.current || !walletAddress) return;

    initRef.current = true;
    fetchRecentQueries();
  }, [walletAddress])

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const openRecentItem = (key)=> {
    setRecentSessionId(key);
    // fetchRecentQueries();
  }

  const openChatPage = () => {
    setRecentSessionId(null);
    fetchRecentQueries();
  }

  const sidebarContent = (
    <Box
      sx={{
        width: { xs: 200, sm: 200, md: 250 }, // Adjust width for different breakpoints
        height: "100vh", // Ensure it takes full height of the viewport
        background: `#03081D`,
        padding: { xs: 1, sm: 1, md: 1 }, // Responsive padding
        color: "white",
        display: "flex",
        flexDirection: "column",
        zIndex: "10000",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "start",
          marginBottom: { xs: 2, sm: 2, md: 2 }, // Responsive margin
          justifyContent: "start",
          padding: { xs: 1, sm: 1, md: 2 }, // Responsive padding
        }}
      >
        <Avatar
          alt="Logo"
          src={logo} // Replace with the path to your logo
          sx={{
            marginRight: 1,
            width: { xs: 136, sm: 153, md: 170 },
            height: { xs: 40, sm: 45, md: 50 },
            borderRadius: 0,
          }} // Adjust size responsively
        />
      </Box>
      <List sx={{ 
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        padding: { xs: 1, sm: 1, md: 1 }, // Responsive padding
      }}>
        <ListItem 
          onClick={openChatPage}
          sx={{
            borderRadius: 1,
            px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            py: 0.5,
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={ChatIcon}
              alt="Example"
              style={{ width: "20px", height: "20px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.1rem", fontWeight: "500" }} primary="Chat" />
        </ListItem>
        <ListItem 
          onClick={openNewsMesh}
          sx={{
            borderRadius: 1,
            px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            py: 0.5,
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={NewsIcon}
              alt="news"
              style={{ width: "20px", height: "20px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.1rem", fontWeight: "500" }} primary="News Meash" />
        </ListItem>
        <ListItem 
          onClick={openPortfolio}
          sx={{
            borderRadius: 1,
            px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            py: 0.5,
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={BusinessIcon}
              alt="portfolio"
              style={{ width: "20px", height: "20px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.1rem", fontWeight: "500" }} primary="Portfolio Insights" />
        </ListItem>      
        { Object.keys(recentQueries).length > 0 && 
        <ListItem 
          sx={{
            marginTop: { xs: 2, sm: 4 },
            borderRadius: 1,
            px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            py: 0.5,
            gap: "1rem",
          }}
        >
          <ListItemText primaryTypographyProps={{ fontSize: "1.2rem", fontWeight: "500" }} primary="Recent" />
        </ListItem> }
        { Object.keys(recentQueries).reverse().map((key, index) => { 
          return (
            <ListItem 
              key={index}
              onClick={() => openRecentItem(key)}
              sx={{
                borderRadius: 1,
                px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
                py: 0.5,
                margin: 0,
                "&:hover": recentSessionId && recentSessionId === key ? {} : { cursor: "pointer", opacity: "0.7" },
                textDecoration: recentSessionId && recentSessionId === key ? "underline" : "unset",
                // backgroundColor: recentSessionId && recentSessionId === key ? "#10131c" : "unset",
                position: "relative",
                zIndex: "10003",
              }}
            >
              <ListItemText 
                primaryTypographyProps={{ 
                  fontSize: "1rem",                  
                }} 
                primary={recentQueries[key].length ? capitalizeFirstLetter(recentQueries[key][0].prompt) : '...'} 
              />
            </ListItem>
          )})}
      </List>
      <List sx={{
          position: "relative",
          zIndex: "10001",
          padding: { xs: 1, sm: 1, md: 1 }, // Responsive padding
        }}
      >
        <ListItem 
          onClick={switchOpenSetting}
          sx={{
            borderRadius: 1,
            px: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            py: 0.5,
            gap: "1rem",
            "&:hover": { cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <SettingsIcon sx={{ color: "white", width: "24px", height: "24px" }} />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.2rem" }} primary="Settings" />
        </ListItem>
        { openSetting && <Box
          sx={{
            position: "absolute",
            zIndex: "10005",
            bottom: "60px",
            left: 0,
            right: "8px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "12px",
            margin: "0 5px",
            padding: "16px",
            color: "#fff",
            background: "#030718",
            gap: "0px",
          }}
        >
          <Box sx={{
            padding: 1,
            borderRadius: 1,
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            width: "100%",            
          }}>
            <Typography
              variant="subtitle1"
              sx={{ 
                textAlign: "left",
              }}
            >
              { `Dark Mode` }
            </Typography>
            <CustomSwitch onChange={switchDarkMode} />
          </Box>
          <Box sx={{
            padding: 1,
            borderRadius: 1,
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
            gap: "12px",
            width: "100%",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" }
          }}>
            <Typography
              variant="subtitle1"
              sx={{ 
                textAlign: "left",
              }}
            >
              { `Documentation` }
            </Typography>
          </Box>
          <Box sx={{
            padding: 1,
            borderRadius: 1,
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
            gap: "12px",
            width: "100%",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" }
          }}>
            <Typography
              variant="subtitle1"
              sx={{ 
                textAlign: "left",
              }}
            >
              { `Buy Athena Tokens` }
            </Typography>
          </Box>
        </Box> }
      </List>
      <Box 
        style={{
          width: "60vh",
          height: "auto",
          position: "absolute",
          bottom: 0,
          left: 0,
        }}
      >
        <img
          src={Galaxy} // Replace with your image path
          alt="Bottom Image"
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </Box>
    </Box>
  );

  return (
    <Box>
      <IconButton
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          top: 10,
          left: 10,
          color: darkMode ? "white" : "black",
        }}
        onClick={toggleDrawer(true)}
      >
        <MenuIcon />
      </IconButton>
      <Drawer
        anchor="left"
        open={sideBarOpen && !openPanel}
        onClose={toggleDrawer(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        {sidebarContent}
      </Drawer>
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        {sidebarContent}
      </Box>
    </Box>
  );
};

export default Sidebar;
