
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

import "./App.css";
import "./index.css";

import ChatUI from "./page/ChatUI";
// import theme from "./theme";

import { Helmet } from 'react-helmet';
import GlobalContextProvider from "./context/GlobalContext";
import { AlertProvider } from "./context/AlertContext";
import { useDarkMode } from "./context/DarkModeContext";

function App() {
  const { darkMode, toggleDarkMode } = useDarkMode();

  const theme = createTheme({
    typography: {
      fontFamily: ["DM Sans"].join(","),
      subtitle1: {
        fontSize: 14,
        lineHeight: "20px",
      },
      body2: {
        fontSize: 20,
        lineHeight: "28px",
        wordWrap: "break-word",
        marginTop: "0 !important",
      },
      alert: {
        fontSize: 18,
        lineHeight: 1.5,
        wordWrap: "break-word"
      }
    },
    palette: {
      mode: darkMode ? 'dark' : 'light',
      green: "#6FB564",
      red: "#DC6C6C",
      modal: "#378AD2",
      greey: "#73716C",
      darkblue: "#292D53",
      modalbody: "#F2EFEA",
      modalinner: "#E7E2DC",
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <Helmet>
        <title>Athena</title>
        <meta name="description" content="Athena provides real-time financial data chatbot services." />
        <meta name="keywords" content="athena, chatbot, financial, real-time" />
      </Helmet>
      <GlobalContextProvider>
        <AlertProvider>
          <ChatUI />
        </AlertProvider>
      </GlobalContextProvider>
    </ThemeProvider>
  );
}

export default App;
