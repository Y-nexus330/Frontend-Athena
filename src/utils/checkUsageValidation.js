import  {
  freeDailyLimit,
  packages,
} from '../data/setting';

import { getSubscribedPlan } from "../utils/helper";

const checkUsageValidation = (count, wallet, balance) => {
  return {
    success: true,
    error: null
  }
  
  if (!wallet) {
    return {
      success: false,
      error: {
        title: 'Connect Wallet to continue',
        content: 'You must be holding at least 60,000 $athena tokens to continue accessing the app.'
      }
    }    
  } else {
    if (count >= freeDailyLimit) {    
      const currentPackage = getSubscribedPlan(balance);

      if (!currentPackage) {
        return {
          success: false,
          error: {
            title: 'Token Balance is not enough',
            content: 'You must be holding at least 60,000 $athena tokens to continue accessing the app.',
          }
        }
      }

      if (count > currentPackage.limit) {
        return {
          success: false,
          error: {
            title: 'Daily Limitation',
            content: `Your current plan is ${currentPackage.title}, and it's daily limitation is ${currentPackage.limit}. You have reached your daily limit. Please try again later.`,
          }
        }
      }
    }
  }

  return {
    success: true,
    error: null
  }
}

export default checkUsageValidation;