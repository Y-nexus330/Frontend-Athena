import React from "react";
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
// import ChatIcon from "@mui/icons-material/Chat";
import ChatIcon from "../assets/dh.png";
// import BusinessIcon from "@mui/icons-material/Business";ask
import BusinessIcon from "../assets/briefcase.png";
import Galaxy from "../assets/sidebar-back-galaxy.png";

// import NewsIcon from "@mui/icons-material/Article";
import NewsIcon from "../assets/newspaper.png";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../assets/athena-dapp-logo.png";

import { AuthContext } from '../context/GlobalContext';

const Sidebar = () => {
  const { openPanel, setOpenPanel, sideBarOpen, setSideBarOpen } = React.useContext(AuthContext);

  const toggleDrawer = (open) => () => {
    setSideBarOpen(open);
  };

  const openNewsMesh = () => {
    setOpenPanel('news');
  }

  const openPortfolio = () => {
    setOpenPanel('portfolio');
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
        gap: 1,
      }}>
        <ListItem 
          sx={{
            paddingLeft: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            paddingRight: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={ChatIcon}
              alt="Example"
              style={{ width: "24px", height: "24px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.2rem" }} primary="Chat" />
        </ListItem>
        <ListItem 
          onClick={openNewsMesh}
          sx={{
            paddingLeft: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            paddingRight: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={NewsIcon}
              alt="Example"
              style={{ width: "24px", height: "24px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.2rem" }} primary="News Meash" />
        </ListItem>
        <ListItem 
          onClick={openPortfolio}
          sx={{
            paddingLeft: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            paddingRight: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={BusinessIcon}
              alt="Example"
              style={{ width: "24px", height: "24px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.1rem" }} primary="Portfolio Insights" />
        </ListItem>
      </List>
      <List sx={{
          padding: { xs: 1, sm: 1, md: 1 }, // Responsive padding
        }}
      >
        <ListItem 
          sx={{
            paddingLeft: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            paddingRight: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <SettingsIcon sx={{ color: "white" }} />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.2rem" }} primary="Settings" />
        </ListItem>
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
          color: "black",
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
