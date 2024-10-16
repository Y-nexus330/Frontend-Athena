import React, { createContext, useContext, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred';

import { 
  Box,
  Typography,
  Modal,
} from "@mui/material";

const AlertContext = createContext();

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};

export const AlertProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(null);
  // const [severity, setSeverity] = useState('info');

  const showAlert = (message) => {
    setMessage(message);
    
    // setSeverity(newSeverity);

    setOpen(true);
  };

  const hideAlert = () => {
    setOpen(false);
  };

  const style = {
    outer: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 400,
      bgcolor: 'modalinner',
      boxShadow: 24,
      py: 3,
      px: 4,
      borderRadius: '12px',
      "&:focus-visible": {
        outline: "none",
      }
    },
    inner: {
      position: 'relative',
    }
  };

  return (
    <AlertContext.Provider value={showAlert}>
      {children}
      <Modal
        open={open}
        onClose={hideAlert}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={{ ...style.outer, width: { xs: "90vw", sm: "500px" } }}>
          <Box sx={{ ...style.inner }}>
            <Box className="closeButton">
              <Box
                onClick={() => {
                  hideAlert(false);
                }}
                sx={{ color: 'greey', fontSize: 32 }}
              >
                &times;
              </Box>
            </Box>
            <Box sx={{ textAlign: "center", marginBottom: 4 }}>
              <ReportGmailerrorredIcon sx={{ color: 'darkblue', fontSize: 40 }} />
            </Box>

            <Typography
              variant="h5"
              component="p"
              sx={{ 
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 4,
              }}
            >
              { message && message.title ? message.title : '' }
            </Typography>
            
            <Typography
              variant="alert"
              component="p"
              sx={{ textAlign: "center", fontWeight: "bold", marginBottom: 3 }}
            >
              { message && message.content ? message.content : '' }
            </Typography>
          </Box>
        </Box>
      </Modal>
      {/* <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={hideAlert}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        severity={severity} 
      >
        <Alert severity={severity} sx={{ 
          alignItems: 'center',
          width: '100%' 
        }}>
          <Typography
            variant="alert"
          >
            {message}
          </Typography>
        </Alert>
      </Snackbar> */}
    </AlertContext.Provider>
  );
};