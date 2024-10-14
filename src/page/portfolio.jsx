import React from "react";

import { 
  Box,
  Typography,
  Grid,
} from "@mui/material";

import PortfolioGraph from "../assets/portfolio_graph.png";
import TokenImg from "../assets/token.png";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import AddIcon from '@mui/icons-material/Add';

const Portfolio = () => {
  return ( 
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      textAlign: "left",
      overflowY: "auto",
      height: "100%",
    }}>
      <Typography 
        variant="h5"
        sx={{ fontWeight: "bold", marginBottom: 4 }}
      >
        Portfolio Insights
      </Typography>
      <Box className="panel-container"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
          width: "100%",
          height: "100%",
        }}
      >
        <Typography 
          variant="h6"
          sx={{ fontWeight: "bold", marginBottom: 4, padding: 8 }}
        >
          Portfolio Insights feature will be releasing shortly
        </Typography>
      </Box>
      {/* <Box className="panel-container"
      sx={{
        display: "flex",
        flexDirection: "column",
        textAlign: "left",
        overflowY: "auto",
        paddingRight: 2
      }}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Box className="panel-content">
              <Typography
                variant="overline"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                Total Value
              </Typography>
              <Typography
                variant="body2"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                145,200.30
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className="panel-content">
              <Typography
                variant="overline"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                Daily Gain
              </Typography>
              <Typography
                variant="body2"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                3,200.30
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Box className="panel-content" sx={{ padding: 4 }}>
          <img
            src={PortfolioGraph} // Replace with your image path
            alt="graph"
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </Box>
        <Box className="panel-content" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={TokenImg} // Replace with your image path
              alt="token"
              style={{
                width: 28,
                height: "auto",
              }}
            />
            <Box>
              <Typography
                variant="body2"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                Bitcoin
              </Typography>
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ fontWeight: "normal" }}
              >
                0.024
              </Typography>
            </Box>
          </Box>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{ fontWeight: "bold" }}
          >
            $12,500.00
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
            <Typography
              variant="subtitle1"
              component="div"
              color="green"
              sx={{ fontWeight: "bold" }}
            >
              +420.04
            </Typography>
            <ArrowDropUpIcon sx={{ color: "green" }} />
          </Box>          
        </Box>
        <Box className="panel-content" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={TokenImg} // Replace with your image path
              alt="token"
              style={{
                width: 28,
                height: "auto",
              }}
            />
            <Box>
              <Typography
                variant="body2"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                Fantom
              </Typography>
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ fontWeight: "normal" }}
              >
                0.024
              </Typography>
            </Box>
          </Box>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{ fontWeight: "bold" }}
          >
            $6,500.00
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
            <Typography
              variant="subtitle1"
              component="div"
              color="green"
              sx={{ fontWeight: "bold" }}
            >
              +220.04
            </Typography>
            <ArrowDropUpIcon sx={{ color: "green" }} />
          </Box>          
        </Box>
        <Box className="panel-content" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={TokenImg} // Replace with your image path
              alt="token"
              style={{
                width: 28,
                height: "auto",
              }}
            />
            <Box>
              <Typography
                variant="body2"
                component="div"
                sx={{ fontWeight: "bold" }}
              >
                Ethereum
              </Typography>
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ fontWeight: "normal" }}
              >
                0.024
              </Typography>
            </Box>
          </Box>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{ fontWeight: "bold" }}
          >
            $24,500.00
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
            <Typography
              variant="subtitle1"
              component="div"
              color="red"
              sx={{ fontWeight: "bold" }}
            >
              -420.04
            </Typography>
            <ArrowDropDownIcon sx={{ color: "red" }} />
          </Box>          
        </Box>
        <Box className="panel-content" sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0 }}>
          <Box 
            sx={{
              display: "flex",
              alignItems: "center",
              "&:hover": {
                cursor: "pointer",
              }
          }}><AddIcon sx={{ color: "black" }} />
          <Typography
            variant="body2"
            component="div"
            color="black"
            sx={{ fontWeight: "bold" }}
          >
            Add Asset
          </Typography>
          </Box>
        </Box>
      </Box> */}
    </Box>
  );
};

export default Portfolio;
