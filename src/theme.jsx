import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: ["Manrope"].join(","),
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
    green: "#6FB564",
    red: "#DC6C6C",
    modal: "#378AD2",
    greey: "#73716C",
    darkblue: "#292D53",
    modalbody: "#F2EFEA",
    modalinner: "#E7E2DC",
  }
});

export default theme;
