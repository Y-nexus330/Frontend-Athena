import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  InputAdornment,
  Typography,
  Avatar,
  Paper,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import axios from "axios";
import LineChart from "./message_chart";
import BouncingDotsLoader from "../components/LoaderDots";
import ScrollToBottom from 'react-scroll-to-bottom';

import { useGlobalContext } from '../context/GlobalContext';
import { useAlert } from '../context/AlertContext';

import { useAccount, useReadContract } from 'wagmi';
import { formatUnits } from 'ethers';

import tokenContract from '../utils/tokenContract';
import checkUsageValidation from '../utils/checkUsageValidation';
import { getSubscribedPlan } from "../utils/helper";

// import LightbulbIcon from "@mui/icons-material/Lightbulb";
import ConnectWalletButton from "./wallet";
import ArrowIcon from "../assets/arrow.png";
import ArrowDarkIcon from "../assets/arrow-dark.png"
import BotIcon from "../assets/athena-logo.png"
import LightbulbIcon  from "../assets/light-bulb.png"

import { useDarkMode } from '../context/DarkModeContext';

function Chat() {
  const { darkMode } = useDarkMode();
  const showAlert = useAlert();
  
  const { 
    walletAddress, 
    usageCount, 
    increaseUsageCount, 
    setPlan, 
    handleWalletConnect,
    recentQueries,
    recentSessionId,
    setRecentSessionId,
    sessionId
  } = useGlobalContext();  

  const [balance, setBalance] = useState(0);

  const { data: contractData, isError: isContractError, isLoading: isContractLoading } = useReadContract({
    abi: tokenContract.abi,
    address: tokenContract.address,
    functionName: 'balanceOf',
    args: [walletAddress],
  });

  useEffect(() => {
    if (contractData) {
      setBalance(formatUnits(contractData, 18));
    }
  }, [contractData, isContractError, isContractLoading])

  useEffect(() => {
    if (balance > 0) {
      const currentPackage = getSubscribedPlan(balance);
      setPlan(currentPackage);
    }
  }, [balance])

  const [loading, setLoading] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [isDisabled, setDisabled] = React.useState(false);
  const [showPrompts, setShowPrompts] = React.useState(true);

  const [messages, setMessages] = React.useState([
    {
      id: 1,
      text: "Hi there! I'm Athena your financial chatbot! I can answer your queries related to financial data as well as trending news regarding any cryptocurrency, stocks, or commodities. How may I help you?",
      sender: "bot",
    },
  ]);

  const messagesEndRef = React.useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (message) => {
    if (message.trim() !== "") {
      const usageValidation = checkUsageValidation(
        usageCount, 
        walletAddress,
        balance,
        sessionId
      );

      if (!usageValidation.success) {
        showAlert(usageValidation.error);
        return;
      }

      setRecentSessionId(null);
      
      const newUserMessage = {
        id: messages.length + 1,
        text: message,
        sender: "user",
      };

      setMessages([...messages, newUserMessage]); // Add user's message to the chat
      setShowPrompts(false); // Hide prompts when a message is sent

      try {
        setLoading(true); // Start loading
        setDisabled(true);

        // Construct the URL with the user's input as a query parameter
        const apiUrl = import.meta.env.VITE_API_URL;

        // Get ip address
			  const ipResponse = await axios.get(`https://api.ipify.org?format=json`);

        const response = await axios.post(apiUrl + 'message', {
          address: walletAddress,
          ip: ipResponse.data.ip,
          login_id: sessionId,
          message: message,
        });

        // const response = await axios.get(apiUrl, {
        //   params: { message: message },
        // });

        // Assuming the server sends back a JSON object with a 'reply' key
        const botMessage = {
          id: messages.length + 2,
          text: response.data.message,
          times: response.data.data.times,
          prices: response.data.data.prices,
          ticker: response.data.data.ticker,
          sender: "bot",
        };

        setMessages((currentMessages) => [...currentMessages, botMessage]); // Add bot's response to the chat

        // Increase API usage acount
        increaseUsageCount();
      } catch (error) {
        console.error("Error:", error);
        const errorMessage = {
          id: messages.length + 2,
          text: "Error getting response from server.",
          sender: "bot",
        };
        setMessages((currentMessages) => [...currentMessages, errorMessage]); // Show error message in the chat
      } finally {
        setLoading(false); // Stop loading
        setDisabled(false)
      }
      setInput(""); // Clear the input field

    }
  };

  const handleInputChange = (event) => {
    setInput(event.target.value);
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSend(input);
    }
  };

  const handleSubmit = () => {
    handleSend(input);
  };

  const handleSuggestedClick = (suggestion) => {
    handleSend(suggestion); // Directly send the suggestion
  };

  const showTextLine = (text) => {
    const line = text.trim();

    if (text === '') {
      return null
    }

    const position = text.indexOf('-');

    if (position === -1) {
      return <p>{text}</p>
    }

    if (position === 0) {      
      const regex = /-(.*?):/;
      const match = text.match(regex);

      if (!match) {
        return <p>{text}</p>
      }

      const before = match.index === 0 ? '-' : text.slice(0, match.index);
      const boldText = match[1];
      const after = text.slice(match.index + match[0].length);

      return (
        <p>
          {before}
          <span style={{ fontWeight: "700" }}>{boldText}</span>
          {after}
        </p>
      );

    } else if (position >= 2 && text.indexOf('-') === 0) {
      return <p>{text.trim().replace('-', '\t•')}</p>
    }

    return <p>{text}</p>
  }

  const Message = ({ message }) => {
    const isBot = message.sender === "bot";
    const lines = message.text.split("\n");
    const wordCounts = lines.map((line) => {
      const words = line.trim().split(/\s+/);
      return words.length;
    });

    const codeBlockPattern = /```\s*([\s\S]*?)\s*```/g;
    const matchedCodeBlocks = [...message.text.matchAll(codeBlockPattern)].map(match => match[1]);

    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: isBot ? "row" : "row",
          justifyContent: "flex-start",
          alignItems: "start",
          marginTop: { xs: 1, sm: 2 },
          marginBottom: isBot ? { xs: 2, sm: 4 } : { xs: 1, sm: 2 },
          overflowX: "hidden",
          width: "100%",
        }}
      >
        <Avatar
          sx={{
            bgcolor: darkMode ? "#C9D1EC" : "#D9D9D9",
            color: darkMode? "#000" : "#000",
            width: { xs: 24, sm: 32 },
            height: { xs: 24, sm: 32 },
          }}
        >
          {isBot ? (
            <img
              src={BotIcon} 
              alt="arrow"
              style={{ 
                width: { xs: 24, sm: 32 },
                height: { xs: 24, sm: 32 },
              }}
            />
          ) : "Y"}
        </Avatar>
        <Paper
          sx={{
            p: 0,
            backgroundColor: "transparent",
            backgroundImage: "unset",
            boxShadow: "none",
            textAlign: "left",
            marginLeft: { xs: 1, sm: 2 },
            marginTop: wordCounts < 8 ? 0.5 : 0,
            maxWidth: "90%",
            whiteSpace: "pre-wrap"
          }}
        >
          {message.text.split(codeBlockPattern).map((text, index) => (
            index % 2 === 0 ? (
              <Box key={index}>
                {text.split("\n").map((line, line_index) => (
                  <Box key={line_index}>
                    <Box
                      sx={{ 
                        fontWeight: isBot ? "normal" : "700",
                        color: darkMode ? "#C9D1EC" : "#0E0E0E",
                        fontSize: "1rem",
                        textWrap: "pretty",
                        marginBottom: { xs: 0.5, sm: 1 }
                      }}
                    >
                      { showTextLine(line) }
                    </Box>                    
                  </Box>
                ))}
              </Box>
            ) : (
              <Box key={index}>
                <Typography
                  variant="body1"
                  component="pre"
                  sx={{ 
                    fontWeight: isBot ? "normal" : "500",
                    color: darkMode ? "#C9D1EC" : "#0E0E0E",
                    fontSize: "1rem"
                  }}
                >
                  <code>{matchedCodeBlocks[(index - 1) / 2]}</code>
                </Typography>
              </Box>              
            )
          ))}

          {isBot && message.times && message.prices && (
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

  const showRecentMessage = () => {
    const data = recentQueries[recentSessionId];
    let messageList = [];

    data.map((item, index) => {
      const userMessage = {
        id: index * 2,
        text: item.prompt,
        sender: "user",
      }
  
      const botData = JSON.parse(item.response)
  
      const botMessage = {
        id: index * 2 + 1,
        text: botData.message ?? '',
        times: botData.data.times ?? '',
        prices: botData.data.prices ?? '',
        ticker: botData.data.ticker ?? '',
        sender: "bot",
      }
  
      messageList = [...messageList, userMessage, botMessage];
    })

    return messageList.map((message) => (
      <Message key={message.id} message={message} />
    )) 
     
  }

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: { xs: 1, sm: 2, md: 2 }
        }}
      >
        <ConnectWalletButton handleWalletConnect={handleWalletConnect} />
      </Box>
      <Box sx={{ 
        height: "100%" 
      }}>
        <Box
          sx={{
            position: "relative",
            height: "100%",
            width: { xs: "90vw", md: "60vw", lg: "60vw" },
            maxWidth: "1200px",
            display: "flex",
            flexDirection: "column",
            marginLeft: "auto",
            marginRight: "auto",
            gap: { xs: 1, sm: 2 }, 
          }}
        >
          <Box 
            className="rounded-3xl"
            sx={{ 
              maxHeight: { xs: "83vh", sm: "80vh" },
              overflowX: "hidden",
              padding: "1rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: darkMode ? "#030718" : "#FEFAF4",
          }}>
            <Box sx={{ height: "100%", flexGrow: 1, overflowY: "auto", p: { xs: 1, sm: 2 } }}>
              <ScrollToBottom sx={{ overflowX: "hidden" }}>
                { !recentSessionId && messages.map((message) => (
                  <Message key={message.id} message={message} />
                ))} 

                { recentSessionId && showRecentMessage(recentSessionId) }

                {loading && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: { xs: 1, sm: 2 },
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: darkMode ? "#C9D1EC" : "#D9D9D9",
                        width: { xs: 24, sm: 32 },
                        height: { xs: 24, sm: 32 },
                      }}
                    >
                      <img
                        src={BotIcon} 
                        alt="arrow"
                        style={{ 
                          width: { xs: 24, sm: 32 },
                          height: { xs: 24, sm: 32 },
                          backgroundImage: "none" 
                        }}
                      />
                    </Avatar>
                    <Paper
                      sx={{
                        p: { xs: 1, sm: 2 },
                        backgroundColor: "transparent",
                        boxShadow: "none",
                        textAlign: "left",
                        marginLeft: 2,
                      }}
                    >
                      <BouncingDotsLoader />
                    </Paper>
                  </Box>
                )}
                <div ref={messagesEndRef} />
              </ScrollToBottom>
            </Box>

            
            {/* Suggested Prompts */}
            { !recentSessionId && !loading && showPrompts && (
              <Box
                sx={{
                  p: { xs: 1, sm: 2 },
                  backgroundColor: "transparent",
                }}
              >
                <Grid container spacing={2} justifyContent="center">
                  {[
                    "Is this a good time to buy BTC?",
                    "What effect will the BTC etf have on the crypto markets.",
                    "Difference between Tron and Ethereum?",
                    "How was Cardano created?",
                    // "Is Tesla stock a good buy?",
                  ].map((suggestion, index) => (
                    <Grid item key={index} xs={12} sm={6}>
                      <Box                        
                        onClick={() => handleSuggestedClick(suggestion)}
                        sx={{
                          minHeight: "92px",
                          display: "flex",
                          gap: 2,
                          textTransform: "none",
                          borderRadius: "12px",
                          margin: "0 5px",
                          padding: "20px",
                          color: "gray",
                          background: darkMode? "transparent" : "#F2EFEA",
                          // borderColor: "#E3E3E3",
                          // borderWidth: darkMode ? "1px" : "2px",
                          "&:hover": {
                            cursor: "pointer"
                          }
                        }}
                      >
                        <img
                          src={LightbulbIcon} 
                          alt="light"
                          style={{ 
                            width: "24px", 
                            height: "24px",
                            filter: darkMode ? "invert(1)" : "unset"
                          }}
                        />                        
                        <Typography
                          variant="body1"
                          component="span"
                          sx={{ 
                            textAlign: "left",
                            color: darkMode ? "#C9D1EC" : "#0E0E0E",
                          }}
                        >
                          {suggestion}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Box>

          <Box sx={{ backgroundColor: "transparent" }}>
            <Grid container spacing={2} alignItems="flex-end">
              <Grid item xs={12}>
                <TextField
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&.Mui-focused fieldset': {
                        borderColor: darkMode ? "#A4ABCA" : "#D1D1D1",
                      }
                    }                    
                  }}
                  fullWidth
                  size="large"
                  placeholder="Ask Athena!"
                  variant="outlined"
                  value={input}
                  className="rounded-2xl"
                  disabled={isDisabled}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  autoComplete="off"
                  InputProps={{
                    sx: {
                      borderRadius: "50px", // Make the TextField completely rounded
                      backgroundColor: darkMode ? "#1B2242" : "#FEFAF4",
                      paddingLeft: "18px",
                      borderColor: darkMode ? "#A4ABCA" : "#D1D1D1",
                      borderWidth: "1px",
                      color: darkMode ? "#C9D1EC" : "#0E0E0E",
                      "&:hover": {
                        borderColor: darkMode ? "#A4ABCA" : "#D1D1D1",
                      },
                      fontSize: "1rem",
                      fontWeight: "500",
                    },
                    endAdornment: (
                      <InputAdornment position="end">
                        <Box
                          onClick={handleSubmit}
                          sx={{
                            "&:hover": {
                              cursor: "pointer"
                            }
                          }}
                        >
                          <img
                            src={darkMode ? ArrowDarkIcon : ArrowIcon} 
                            alt="arrow"
                            style={{ width: "32px", height: "30px" }}
                          />
                        </Box>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Chat;
