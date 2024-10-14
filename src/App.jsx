import { ThemeProvider } from "@mui/material/styles";
import "./App.css";
import "./index.css";

import ChatUI from "./page/ChatUI";
import theme from "./theme";

import { Helmet } from 'react-helmet';
import GlobalContext from "./context/GlobalContext";
import { AlertProvider } from "./context/AlertContext";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Helmet>
        <title>Athena</title>
        <meta name="description" content="Athena provides real-time financial data chatbot services." />
        <meta name="keywords" content="athena, chatbot, financial, real-time" />
      </Helmet>
      <GlobalContext>
        <AlertProvider>
          <ChatUI />
        </AlertProvider>
      </GlobalContext>
    </ThemeProvider>
  );
}

export default App;
