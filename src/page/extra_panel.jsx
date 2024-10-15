import React from "react";
import { 
  Box,
  Drawer,
} from "@mui/material";

import CloseIcon from '@mui/icons-material/Close';

import { AuthContext } from '../context/GlobalContext';

import Slide from '@mui/material/Slide';

import NewsMesh from "./news_mesh";
import Portfolio from "./portfolio";

import { useDarkMode } from "../context/DarkModeContext";

const ExtraPanel = () => {
  const { darkMode } = useDarkMode();

  const { openPanel, setOpenPanel, setSideBarOpen } = React.useContext(AuthContext);
  const containerRef = React.useRef(null);

  const closePanel = () => {
    setSideBarOpen(false);
    setOpenPanel(null);
  }

  return ( 
    <div className="">
       <Drawer
          className="side-slidebar"
          anchor="left"
          open={openPanel !== null}
          onClose={closePanel}
          container={() => document.querySelector('#panel_container')}
          sx={{ 
            display: { xs: "flex", md: "flex" },
            position: "absolute",
            "& .MuiBackdrop-root": {
              display: "none"
            },
            "& .MuiDrawer-paper": {
              position: "absolute",
              zIndex: "999",
              height: { xs: '80vh', md: '90vh'},
              width: { xs: 'unset', md: 600 },
              top: { xs: '10vh', md: '5vh' },
              left: { xs: '5vw', md: 30 },
              right: { xs: '5vw', md: 'unset' },
              transform: "translate(0, -50%)",
              background: darkMode ? "#1B2242" : "#F2EFEA",
              borderRadius: "20px",
              animation: "slide 0.5s ease-in-out",
            }
          }}
        > 
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            paddingTop: 4,
            paddingLeft: 3,
            paddingBottom: 2,
            paddingRight: 1,
            overflow: "hidden",
            height: "100%",
          }}>
            <Box 
              sx={{
                position: "absolute",
                top: "20px",
                right: "20px",
              }}
            >
              <Box 
                onClick={closePanel} 
                sx={{
                  filter: darkMode ? "invert(1)" : "unset",
                  "&:hover": {
                    cursor: "pointer",
                  }
                }}
              >
                <CloseIcon sx={{ color: "black" }} />
              </Box>
            </Box>
            { openPanel === 'news' &&
              <NewsMesh />
            }
            { openPanel === 'portfolio' &&
              <Portfolio />
            }
          </Box>          
        </Drawer>
    </div>
  );
};

export default ExtraPanel;
