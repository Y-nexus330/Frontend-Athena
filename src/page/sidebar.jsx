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
import Galaxy from "../assets/gallaxy.png";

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
        background: `black`,
        padding: { xs: 1, sm: 1, md: 1 }, // Responsive padding
        color: "white",
        display: "flex",
        flexDirection: "column",
        zIndex: "10000",
        position: "relative",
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
          sx={{
            padding: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1.25rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={ChatIcon}
              alt="Example"
              style={{ width: "28px", height: "28px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.25rem" }} primary="Chat" />
        </ListItem>
        <ListItem 
          onClick={openNewsMesh}
          sx={{
            padding: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1.25rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={NewsIcon}
              alt="Example"
              style={{ width: "28px", height: "26px" }}
            />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: "1.1rem" }} primary="News Meash" />
        </ListItem>
        <ListItem 
          onClick={openPortfolio}
          sx={{
            padding: { xs: 1, sm: 1, md: 2 }, // Responsive padding
            gap: "1.25rem",
            "&:hover": { backgroundColor: "#10131c", cursor: "pointer" } 
          }}
        >
          <ListItemIcon sx={{ minWidth: "unset" }}>
            <img
              src={BusinessIcon}
              alt="Example"
              style={{ width: "28px", height: "28px" }}
            />
          </ListItemIcon>
          <ListItemText primary="Portfolio Insights" />
        </ListItem>
      </List>
      <List>
        <img
          src={Galaxy} // Replace with your image path
          alt="Bottom Image"
          style={{
            width: "100%",
            height: "auto",
            position: "absolute",
            bottom: 0,
            left: 0,
            borderRadius: "20px", // Adjust the radius as needed
            boxShadow: "0 4px 8px rgba(0, 1, 1, 1.5)", // Add a soft shadow
          }}
        />
        <ListItem button sx={{ "&:hover": { backgroundColor: "#10131c" } }}>
          <ListItemIcon>
            <SettingsIcon sx={{ color: "white" }} />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
      </List>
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
