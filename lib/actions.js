'use server';
import { auth } from '@/auth';

/*Add New User*/
export const addNewUser = async (user, locale = 'en') => {
  const env = process.env;
  const session = await auth();

  const bodyJSON = user;
  try {
    const response = await fetch(env.API_BASE_URL + '/users/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`,
        'Accept-Language': locale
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
export const getUsersData = async (
  offset,
  limit = 5,
  filters = [],
  isActive
) => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL +
        `/users/?username=${filters}&is_active=${isActive}&limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );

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

/*Get All Universities*/
export const getUniversities = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/configurations/universities', {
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
/*Get All Governorates*/
export const GetGovernorates = async (year = new Date().getFullYear()) => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL +
        `/configurations/governorates/?year=${year}&exclude_used_in_properties=true`,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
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
export const ChangePassword = async (id, password) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/users/change-password/${id}/`,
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
/*Add New Priority*/
export const addNewPriorities = async priority => {
  const env = process.env;
  const session = await auth();

  const bodyJSON = priority;
  try {
    const response = await fetch(
      env.API_BASE_URL + '/configurations/priorities/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        body: JSON.stringify(bodyJSON)
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/* Update phone or email */
export const UpdateProfile = async (body, locale = 'en') => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(`${env.API_BASE_URL}/users/update-info/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      body: JSON.stringify(body),
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const verifyOTP = async (body, locale = 'en') => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(`${env.API_BASE_URL}/users/verify-otp/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      body: JSON.stringify(body),
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/* Accepted students */
export const recoveryStudents = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/accepted-students/sync-accepted-students`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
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

export const getAcceptedStudents = async (
  offset,
  limit = 100,
  filters = {},
  locale = 'en'
) => {
  const env = process.env;
  const session = await auth();

  try {
    const response = await fetch(
      `${env.API_BASE_URL}/accepted-students/?limit=${limit}&offset=${offset}` +
        (filters.national_number
          ? `&national_number=${filters.national_number}`
          : '') +
        (filters.full_name_ar ? `&full_name_ar=${filters.full_name_ar}` : '') +
        (filters.full_name_en ? `&full_name_en=${filters.full_name_en}` : ''),

      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`,
          'Accept-Language': locale
        },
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

export const getConfigurations = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(`${env.API_BASE_URL}/configurations/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const syncProcessTransfers = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/sync-objected-students/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
        cache: 'no-store'
      }
    );
    const status = response.status;
    return status;
  } catch (error) {
    return null;
  }
};

export const getObjectedStudentsType = async (
  certificate_type,
  offset,
  limit = 100,
  filters
) => {
  const env = process.env;
  const session = await auth();
  const url =
    `${env.API_BASE_URL}/objected-students/?is_order=true&certificate_type=${certificate_type}&limit=${limit}&offset=${offset}` +
    (filters.national_number
      ? `&national_number=${filters.national_number}`
      : '');
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
/*Get All a Priorities*/
export const GetPriorities = async (offset, limit = 5) => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL +
        `/configurations/priorities/?limit=${limit}&offset=${offset}`,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
    const status = res.status;
    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

/*Edit Priority*/
export const updatePriorities = async (priority_id, priority) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      env.API_BASE_URL + `/configurations/priorities/${priority_id}/`,
      {
        method: 'PUT',
        headers: {
          'Accept-Language': '',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        body: JSON.stringify(priority)
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
/*Get All Majors*/

export const getMajors = async (
  university_id,
  approval_rate = null,
  high_school_certificate = null,
  gender = null,
  religion = null
) => {
  const env = process.env;
  const session = await auth();
  try {
    // Build query string based on the optional parameters
    const queryParams = new URLSearchParams();
    if (approval_rate) queryParams.append('approval_rate', approval_rate);
    if (high_school_certificate)
      queryParams.append('high_school_certificate', high_school_certificate);
    if (gender) queryParams.append('gender', gender);
    if (religion) queryParams.append('religion', religion);

    // Construct the full URL with query parameters
    const url = `${env.API_BASE_URL}/configurations/${university_id}/majors/?${queryParams.toString()}`;
    const res = await fetch(url, {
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

/*Delete Priority*/
export const deletePriority = async id => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/configurations/priorities/${id}/`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    return { status };
  } catch (error) {
    return null;
  }
};
export const getAcceptedStudentByNationalId = async nationalId => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/accepted-students/?year=${new Date().getFullYear()}&national_number_eq=${nationalId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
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

export const addObjectedStudent = async (objected, locale) => {
  const env = process.env;
  const session = await auth();

  try {
    const response = await fetch(
      env.API_BASE_URL + '/objected-students/create/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        body: JSON.stringify(objected),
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

export const getManuallyAddedObjectedStudent = async (offset, limit = 100) => {
  const env = process.env;
  const session = await auth();

  try {
    const response = await fetch(
      env.API_BASE_URL +
        `/objected-students/?certificate_type=5&limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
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

/*Export Execl Priority*/
export const exportExecl = async () => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/export-excel/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const deleteManuallyAddedObjectedStudent = async id => {
  const env = process.env;
  const session = await auth();

  try {
    const response = await fetch(
      env.API_BASE_URL + `/objected-students/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
    const status = response.status;

    return { status };
  } catch (error) {
    return null;
  }
};

export const getObjectedStudentById = async id => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/${id}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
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

export const updateObjectedStudent = async (id, objected, locale) => {
  const env = process.env;
  const session = await auth();

  try {
    const response = await fetch(
      env.API_BASE_URL + `/objected-students/${id}/`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        body: JSON.stringify(objected),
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

export const getWrongChoice = async (offset, limit = 10, filters) => {
  const env = process.env;
  const session = await auth();
  const na = filters === '' ? '' : `&national_number=${filters}`;
  try {
    const response = await fetch(
      env.API_BASE_URL +
        `/objected-students/wrong-choices/?limit=${limit}&offset=${offset}` +
        na,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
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

export const getSMS = async (isActive = null) => {
  const env = process.env;
  const session = await auth();
  const url =
    isActive !== null
      ? env.API_BASE_URL + `/sms/?is_active=${isActive}`
      : env.API_BASE_URL + '/sms/';
  try {
    const res = await fetch(url, {
      method: 'GET',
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

export const getWrongChoiceStudentById = async id => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/wrong-choices/${id}/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getSMSTokens = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/sms/tokens/', {
      method: 'GET',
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

export const addNewSmsTemplate = async (template, locale = 'en') => {
  const env = process.env;
  const session = await auth();

  const bodyJSON = template;
  try {
    const response = await fetch(env.API_BASE_URL + '/sms/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.user?.token}`,
        'Accept-Language': locale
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

export const updateSMSTemplate = async (id, template, locale) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/sms/sms-template/${id}/`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        body: JSON.stringify(template)
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getSMSTemplateById = async id => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/sms/sms-template/${id}/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`
        },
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

export const getUniversityByFilteredMajor = async (
  university_id,
  least_accepted_score,
  high_school_certificate,
  gender,
  religion,
  governorate_id,
  student_id
) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      env.API_BASE_URL +
        `/configurations/${university_id}/majors/?least_accepted_score=${governorate_id},${least_accepted_score},${student_id}&high_school_certificate=${high_school_certificate}&gender=${gender}&religion=${religion}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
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

export const updateStudentChoice = async (studentId, new_major_id) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/wrong-choices/${studentId}/`,
      {
        method: 'PUT',
        headers: {
          'Accept-Language': '',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        body: JSON.stringify(new_major_id)
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const wrongChoiceExportExcel = async () => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/wrong-choices/export-excel/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const deleteSMSNotification = async id => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/sms/sms-template/${id}/`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    return { status };
  } catch (error) {
    return null;
  }
};
export const getSimilarMajors = async (
  offset = 0,
  limit = 5,
  locale = 'en'
) => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      `${env.API_BASE_URL}/configurations/major-groups/?limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        cache: 'no-store'
      }
    );
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
export const CreateProcessSettings = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL + '/process-settings/create-settings/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );

    const status = res.status;
    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const GetProcessSettings = async (certificate_type, year = null) => {
  const env = process.env;
  const session = await auth();
  const currentYear = year ? year : new Date().getFullYear();
  try {
    const res = await fetch(
      env.API_BASE_URL +
        `/process-settings/?certificate_type=${certificate_type}&year=${currentYear}`,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const UpdateProcessSettings = async (data, certificate_type) => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL +
        `/process-settings/update-settings/?certificate_type=${certificate_type}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        body: JSON.stringify(data),
        cache: 'no-store'
      }
    );
    const status = res.status;
    const responseBody = await res.json();

    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getSimilarMajorGroups = async () => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/configurations/custom-major-groups/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const GetMajorDetails = async major_id => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(
      env.API_BASE_URL + `/configurations/majors/${major_id}/`,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
    const status = res.status;

    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const createOrUpdateMajors = async body => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/configurations/major-groups/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        body: body
      }
    );
    const status = response.status;
    return { status };
  } catch (error) {
    return null;
  }
};

export const startTransfareProcess = async certificate_type => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/start-transfer/?certificate_type=${certificate_type}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const GetSystemStatus = async year => {
  const env = process.env;
  const session = await auth();

  try {
    const res = await fetch(
      env.API_BASE_URL + `/objected-students/lock-system-view/?year=${year}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        },
        cache: 'no-store'
      }
    );
    const status = res.status;
    const responseBody = await res.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getStudentResultByCertificateType = async (
  certificate_type,
  offset,
  limit = 100,
  filters,
  locale = 'en',
  year = new Date().getFullYear()
) => {
  const env = process.env;
  const session = await auth();
  const url =
    `${env.API_BASE_URL}/objected-students/student-result/?certificate_type=${certificate_type}&limit=${limit}&offset=${offset}&year=${year}` +
    (filters.national_number
      ? `&national_number=${filters.national_number}`
      : '') +
    (filters.year ? `&year=${filters.year}` : `&year=${year}`);
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const exportStudentResultExecl = async (
  locale = 'en',
  year = new Date().getFullYear()
) => {
  year = year === '' ? new Date().getFullYear() : year;
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/student-result/export-excel/?year=${year}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const getIsAcceptTransferAllowed = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/check-new-major-filled/`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const toggleFirstApprove = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/toggle-first-approved/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const toggleHeighEducationApprove = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/toggle-high-education-approved/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const toggleFinalApprove = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/toggle-final-approved/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const addNote = async body => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/notes/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      body: body,
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getNote = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/notes/`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getAllRecordYears = async () => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + '/locksystem/years/', {
      method: 'GET',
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

export const getObjectedStudentsSMS = async (filters, offset, limit = 100) => {
  const env = process.env;
  const session = await auth();
  const url =
    `${env.API_BASE_URL}/objected-students/?is_order_for_sms=true&limit=${limit}&offset=${offset}` +
    (filters.national_number
      ? `&national_number=${filters.national_number}`
      : '');
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getLeastApprovalReport = async filters => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/configurations/least-approval-report/${filters}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getYearRecord = async year => {
  const env = process.env;
  const session = await auth();
  try {
    const res = await fetch(env.API_BASE_URL + `/history-users/?year=${year}`, {
      method: 'GET',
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

export const checkSMS = async (studentId, isCheck) => {
  const env = process.env;
  const session = await auth();
  const body = JSON.stringify({
    is_other_sms: !isCheck
  });
  const url = `${env.API_BASE_URL}/sms/update-is-other-sms/${studentId}/`;
  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      body: body,
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const sendSMS = async () => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/sms/send-sms/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
        // do not add the accept language header
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const getInOutReport = async (
  certificate_type,
  filter,
  offset,
  limit = 100
) => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/process-settings/in-out-report/${filter}&limit=${limit}&offset=${offset}&certificate_type=${certificate_type}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const exportExeclLeastApprovalReport = async (filters, locale) => {
  const env = process.env;
  const session = await auth();
  const yearURL = filters.year ? filters.year : new Date().getFullYear();

  const url = `${env.API_BASE_URL}/configurations/least-approval-report/export-excel/?year=${yearURL}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      cache: 'no-store'
    });
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const exportExeclInOutReport = async year => {
  const session = await auth();
  const env = process.env;

  try {
    const response = await fetch(
      `${env.API_BASE_URL}/process-settings/in-out-report/export-excel/${year}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const getInquiryReport = async (filter, locale) => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/accepted-students/inquiry/${filter}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const exportExeclInquiryReport = async (filter, locale) => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/accepted-students/inquiry/export-excel/${filter}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const getStudentsContiguousRateReport = async (
  filter,
  locale = 'en'
) => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/?is_same_score=true&is_order=true&${filter}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const exportExeclContinuousRateReport = async (filter, locale) => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/objected-students/continuous-rate-report/export-excel/${filter}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const getObjectedStudentsByNationalNumber = async (
  nationalNumber,
  locale = 'en'
) => {
  const session = await auth();
  const env = process.env;
  const url = `${env.API_BASE_URL}/objected-students/?national_number=${nationalNumber}&year=${new Date().getFullYear()}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const validateUniqueness = async (requestBody, locale) => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      env.API_BASE_URL + '/users/validate-uniqueness/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        body: JSON.stringify(requestBody)
      }
    );
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const verifyUserContact = async (body, locale = 'en') => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(`${env.API_BASE_URL}/users/generate-otp/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`,
        'Accept-Language': locale
      },
      body: JSON.stringify(body),
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const verifyUserOTP = async (body, locale = 'en') => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/users/verify-phone-email-otp/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.user.token}`,
          'Accept-Language': locale
        },
        body: JSON.stringify(body),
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

export const exportSimilarGroupsToExecl = async (locale = 'en') => {
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/configurations/major-groups/export-excel/`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const ExportPrioritiesToExcel = async (locale = 'en') => {
  const env = process.env;
  const session = await auth();
  try {
    const response = await fetch(
      env.API_BASE_URL + '/configurations/priorities/export-excel/',
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        },
        cache: 'no-store'
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const exportProcessSettingToExecl = async (
  locale = 'en',
  year = new Date().getFullYear()
) => {
  year = year === '' ? new Date().getFullYear() : year;
  const session = await auth();
  const env = process.env;
  try {
    const response = await fetch(
      `${env.API_BASE_URL}/process-settings/export-excel/?year=${year}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.user?.token}`,
          'Accept-Language': locale
        }
      }
    );
    const status = response.status;
    const blob = await response.blob();
    return { status, blob };
  } catch (error) {
    return null;
  }
};

export const getObjectedStudentsToRetrySendMessage = async (
  offset,
  limit = 100
) => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/objected-students/?is_order=true&is_sms_sent=false&limit=${limit}&offset=${offset}`;
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
      },
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};

export const sendSMSPerTemplate = async data => {
  const env = process.env;
  const session = await auth();
  const url = `${env.API_BASE_URL}/sms/send-sms-per-template/`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.user.token}`
        // do not add the accept language header
      },
      body: JSON.stringify(data),
      cache: 'no-store'
    });
    const status = response.status;
    const responseBody = await response.json();
    return { status, responseBody };
  } catch (error) {
    return null;
  }
};
