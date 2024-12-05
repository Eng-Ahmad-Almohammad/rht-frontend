'use server';
import { auth } from '@/auth';

/*Add New User*/
export const addNewUser = async user => {
  const env = process.env;
  const session = await auth();

  const bodyJSON = user;
  try {
    const response = await fetch(env.API_BASE_URL + '/users/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      body: JSON.stringify(bodyJSON)
    });
    const status = response.status;
    const responseBody = await response.json();

    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*Update User*/
export const updateUser = async (user_id, user) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(`${env.API_BASE_URL}/users/${user_id}/`, {
      method: 'PATCH',
      headers: {
        'Accept-Language': '',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      body: JSON.stringify(user)
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*GET All Users*/
export const GetUsersData = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/users', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      cache: 'no-store'
    });
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
/*GET User data*/
export const GetCurrentUserData = async user_id => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + `/users/${user_id}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      cache: 'no-store'
    });
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*GET All Rank*/
export const GetRanks = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/users/military-rank', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      cache: 'no-store'
    });
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*GET All Permissions*/
export const GetPermissions = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/users/permissions', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`
      },
      cache: 'no-store'
    });
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*Change Password*/
export const ChangePassword = async password => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/users/change-password/${session.user.id}/`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
        body: JSON.stringify(password),
        cache: 'no-store'
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
