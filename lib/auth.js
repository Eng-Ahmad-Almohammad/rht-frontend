'use server';
import { auth } from '@/auth';

export const verifyLoginOTP = async bodyJs => {
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + '/login-otp/', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: bodyJs
    });
    return response;
  } catch (error) {
    return null;
  }
};

export const getRefreshToken = async refreshToken => {
  const baseURL = process.env.API_BASE_URL;
  const response = await fetch(baseURL + '/token/refresh/', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: refreshToken
  });

  return response;
};

export const sendLoginOTP = async (body, locale = 'en') => {
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + '/login/', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Accept-Language': locale
      },
      body: JSON.stringify(body)
    });
    const responseBody = await response.json();
    const isOK = response.ok;
    const error = responseBody;
    return { isOK, error };
  } catch (error) {
    return null;
  }
};

export const changePassword = async (id, body) => {
  const session = await auth();
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + `/users/change-password/${id}/`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      body: JSON.stringify(body)
    });
    const responseBody = await response.json();

    const isOK = response.ok;
    const error = responseBody;
    const status = response.status;
    return { isOK, error, status };
  } catch (error) {
    return null;
  }
};

export const sendForgetPasswordOTP = async (body, locale) => {
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + '/forget-password/', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Accept-Language': locale
      },
      body: JSON.stringify(body)
    });
    const responseBody = await response.json();
    const status = response.status;
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const forgetPassword = async (body, locale) => {
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + '/otp-forget-password/', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'Accept-Language': locale
      },
      body: JSON.stringify(body)
    });
    const responseBody = await response.json();
    const status = response.status;
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const blacklistRefreshToken = async refreshToken => {
  const baseURL = process.env.API_BASE_URL;
  try {
    const response = await fetch(baseURL + '/token/blacklist/', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(refreshToken)
    });

    const responseBody = await response.json();
    const status = response.status;
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
