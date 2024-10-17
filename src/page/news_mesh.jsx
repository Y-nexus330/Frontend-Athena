import React, { useContext, useEffect, useRef, useState } from 'react';
import axios from "axios";

import { 
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  InputAdornment,
  Avatar,
  Paper,
} from "@mui/material";

import LineChart from "./message_chart";
import BouncingDotsLoader from "../components/LoaderDots";
import BitCoin from "../assets/bitcoin.png";

import { useGlobalContext } from '../context/GlobalContext';

const NewsMesh = () => {
  const { walletAddress, newsData, setNewsData } = useGlobalContext();

  const initRef = useRef(false);
  
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        setLoading(true);

        const apiUrl = import.meta.env.VITE_API_URL;
        // const response = await axios.get(
        //   apiUrl,
        //   {
        //     params: { message: 'Latest News on Bitcoin' },
        //   }
        // );

        const response = await axios.post(apiUrl + 'message', {
          address: walletAddress,
          message: 'Latest News on Bitcoin',
          news: true,
        });
        
        const botMessage = {
          text: response.data.message,
          times: response.data.data.times,
          prices: response.data.data.prices,
          ticker: response.data.data.ticker,
        };

        // Fetch the prices from CoinGecko API
        const coinPriceResponse = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum');
        const data = await coinPriceResponse.json();
        
        // Extract BTC and ETH prices
        const btcPrice = data.find(coin => coin.id === 'bitcoin').current_price;
        const ethPrice = data.find(coin => coin.id === 'ethereum').current_price;

        setNewsData({
          ...botMessage,
          btcPrice,
          ethPrice,
        });
      } catch (error) {
        setErrorMsg('Error getting response from server.');
      } finally {
        setLoading(false);
      }
    }

    if (initRef.current === false) {
      initRef.current = true;

      if (!newsData) {
        fetchNewsData();
      } else {
        setLoading(false);
      }
    }
  }, []);

  const Message = ({ message }) => {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "start",
          marginTop: { sm: 0 },
          marginBottom: { xs: 1, sm: 2 },
        }}
      > 
        <Paper
          sx={{
            p: { sm: 0 },
            backgroundColor: "transparent",
            boxShadow: "none",
            textAlign: "left",
            marginLeft: 0,
            marginTop: 1,
            backgroundImage: "unset !important"
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box className="panel-content">
                <Typography
                  variant="overline"
                  component="div"
                  sx={{ fontWeight: "bold" }}
                >
                  BTC Price
                </Typography>
                <Typography
                  variant="body2"
                  component="div"
                  sx={{ fontWeight: "bold" }}
                >
                  { message.btcPrice.toLocaleString() }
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
                  ETH Price
                </Typography>
                <Typography
                  variant="body2"
                  component="div"
                  sx={{ fontWeight: "bold" }}
                >
                  { message.ethPrice.toLocaleString() }
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Box>
          {message.text.split("\n-").map((line, index) => 
            {
              let parsed = parseTextLine(line);

              if (index === 0) {
                return (<Box key={index}></Box>);
              }

              if (parsed.title || parsed.content) {
                return (
                  <Box key={index} className="panel-content">
                    { parsed.title && <Typography
                      variant="body2"
                      component="div"
                      sx={{ marginTop: 2, fontWeight: "bold" }}
                    >
                      { parsed.title }
                    </Typography> 
                    }

                    { parsed.content && <Typography
                      variant="subtitle1"
                      component="div"
                      sx={{ marginTop: 1, fontWeight: "normal" }}
                    >
                      { parsed.content }
                    </Typography> 
                    }
                  </Box>
                )
              }

              return (<Box key={index}></Box>);
            }
          )}
          </Box>
          {message.times && message.prices && (
            <LineChart
              timeData={message.times}
              priceData={message.prices}
              ticker={message.ticker}
            />
          )}
        </Paper>
      </Box>
    );
  };

  const findAllSubstrings = (text, start, end) => {
    const regex = new RegExp(`${start}(.*?)${end}`, 'g');
    const matches = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match[1].length < 100) {
        matches.push(match[1]);
      }
    }

    return matches;
  }

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const getBlockTitle = (text) => {
    const titleKeywords = [
      { start: ' ', end: ':' },
      { start: ' ', end: ',' },
      { start: ' ', end: '\u00ebl' },
    ]

    for (let keyword of titleKeywords) {
      let titleCandidates = findAllSubstrings(text, keyword.start, keyword.end);

      if (titleCandidates.length) {
        return titleCandidates[0];
      } else {
        return null;
      }
    }
  }

  const parseTextLine = (text) => {
    let title = getBlockTitle(text);
    let content = '';

    if (title) {
      title = capitalizeFirstLetter(title);
      content =  capitalizeFirstLetter(text.replace(title, '').slice(2).trim());
    } else {
      content = capitalizeFirstLetter(text.trim());

      if (content.length < 100) {
        content = null;
      }
    }

    return { title, content }
  }

  return ( 
    <Box     
    sx={{
      display: "flex",
      flexDirection: "column",
      textAlign: "left",
      overflowY: "auto",
    }}>
      <Typography 
        variant="h5"
        sx={{ fontWeight: "bold", marginBottom: 4 }}
      >
        News Mesh
      </Typography>
      <Box className="panel-container"
      sx={{
        display: "flex",
        flexDirection: "column",
        textAlign: "left",
        overflowY: "auto",
        paddingRight: 2
      }}>
        <>
          { !loading && !errorMsg && (
          <>
            <img
              src={BitCoin} // Replace with your image path
              alt="Bitcoin"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
            <Message message={newsData} />
          </>)}

          { !loading && !errorMsg && (<>
            <Typography
              variant="body2"
              component="div"
              sx={{ fontWeight: "bold" }}
            >
              { errorMsg }
            </Typography>    
          </>)}

          {loading && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                marginBottom: { xs: 1, sm: 2 },
              }}
            >
              <Paper
                sx={{                  
                  p: { xs: 1, sm: 2 },
                  backgroundColor: "transparent",
                  backgroundImage: "unset",
                  boxShadow: "none",
                  textAlign: "left",
                  marginLeft: 2,
                }}
              >
                <BouncingDotsLoader />
              </Paper>
            </Box>
          )}
        </>
      </Box>
    </Box>
  );
};

export default NewsMesh;
