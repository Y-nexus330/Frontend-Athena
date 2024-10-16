import axios from "axios";

const getUsageCount = async (network, wallet) => {
  if (!network || !wallet) {
    return -1;    
  } 

  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const response = await axios.post(apiUrl + 'usage', { 
      network: network.id,
      address: wallet
    });
    
    console.log(response.data);

    return response.data.usage;
  } catch (error) {
    console.error(error);
    return -1;
  }
}

export default getUsageCount;