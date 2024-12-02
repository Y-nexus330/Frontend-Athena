import axios from "axios";

const getUsageCount = async (wallet) => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL;

    // Get ip address
    const ipResponse = await axios.get(`https://api.ipify.org?format=json`);

    const response = await axios.post(apiUrl + 'usage', { 
      address: wallet,
      ip: ipResponse.data.ip,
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