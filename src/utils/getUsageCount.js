import axios from "axios";

const getUsageCount = async (wallet) => {
  return 0;
  
  if (!wallet) {
    return -1;    
  } 

  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const response = await axios.post(apiUrl + 'usage', { 
      address: wallet
    });
    
    if (response.data.success)
      return response.data.data.usage;
    else
      return -1;
  } catch (error) {
    console.error(error);
    return -1;
  }
}

export default getUsageCount;