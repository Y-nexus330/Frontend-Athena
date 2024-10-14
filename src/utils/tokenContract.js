const tokenContract = {
  address: import.meta.env.VITE_TOKEN_ADDRESS,
  abi: [
    // Minimal ABI required to get the balance
    {
      constant: true,
      inputs: [{ name: '_owner', type: 'address' }],
      name: 'balanceOf',
      outputs: [{ name: 'balance', type: 'uint256' }],
      type: 'function',
    },
  ],
};

export default tokenContract;