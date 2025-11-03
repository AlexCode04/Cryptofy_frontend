import axios from 'axios';

export const FetchVault = async (token: string, methodtype: string, endpoint: string) => {
  try {
    const response = await axios({
      method: methodtype,
      url: `${process.env.NEXT_PUBLIC_API_URL}/${endpoint}`,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response;
  } catch (error) {
    console.error('Error fetching vault:', error);
    throw error;
  }
};

export const FetchVaultWithData = async (token: string, methodtype: string, endpoint: string, data: any) => {
  try {
    const response = await axios({
      method: methodtype,
      url: `${process.env.NEXT_PUBLIC_API_URL}/${endpoint}`,
      headers: {
        Authorization: `Bearer ${token}`
      },
      data
    });
    return response;
  } catch (error) {
    console.error('Error fetching vault:', error);
    throw error;
  }
};
