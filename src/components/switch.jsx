import * as React from 'react';
import { styled } from '@mui/material/styles';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BorderColor } from '@mui/icons-material';

const CustomSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => 
  ({
    width: 28,
    height: 18,
    padding: 0,
    '& .MuiSwitch-switchBase': {
      padding: 2,
      margin: 1,
      transitionDuration: '300ms',
      '&.Mui-checked': {
        transform: 'translateX(10px)',
        color: '#000',
        '& + .MuiSwitch-track': {
          backgroundColor: '#888',
          opacity: 1,        
          ...theme.applyStyles('dark', {
            backgroundColor: '#888',
          }),
        },
        '&.Mui-disabled + .MuiSwitch-track': {
          opacity: 0.5,
        },
        '.MuiSwitch-thumb': {
        }
      },
      '&.Mui-focusVisible .MuiSwitch-thumb': {
        color: '#ff0000',
        border: '6px solid #fff',
      },
      '&.Mui-disabled .MuiSwitch-thumb': {
        color: '#ff0000',
        ...theme.applyStyles('dark', {
          color: theme.palette.grey[600],
        }),
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.7,
        ...theme.applyStyles('dark', {
          opacity: 0.3,
        }),
      },
    },
    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: "12px !important",
      height: "12px !important",
    },
    '& .MuiSwitch-track': {
      borderRadius: 12,
      backgroundColor: '#888',
      opacity: 1,
      transition: theme.transitions.create(['background-color'], {
        duration: 500,
      }),
      ...theme.applyStyles('dark', {
        backgroundColor: '#39393D',
      }),
    },
  }
));

export default CustomSwitch;