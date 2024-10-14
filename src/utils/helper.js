import  { packages } from '../data/setting';

// Function to concise the address of the wallet to show on button
export const conciseAddress = (address, startSlice = 7, endSlice = 5) => {
    if (address) {
      return `${address.slice(0, startSlice)}...${address.slice(
        address.length - endSlice,
        address.length
      )}`;
    }
    return '';
};

export const getFormattedDateStr = () => {
  let date = new Date();

  let year = date.getFullYear();
  let month = (date.getMonth() + 1).toString().padStart(2, '0');
  let day = date.getDate().toString().padStart(2, '0');

  return `${month}/${day}/${year}`;
}

export const getSubscribedPlan = (balance) => {
  if (balance <= 0) return null;

  const res = packages.filter((plan) => {
    return balance >= plan.balance
  });

  if (res.length) {
    const plan = res.pop();

    return plan;
  } else {
    return null;
  }
};