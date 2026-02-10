const API_URL = "http://localhost:5000/api/notices";

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.token) {
    return { Authorization: `Bearer ${user.token}` };
  } else {
    return {};
  }
};

export const createNotice = async (noticeData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(noticeData),
  });

  if (!response.ok) {
    throw new Error("Failed to create notice");
  }

  return await response.json();
};

export const getNotices = async () => {
    const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
            ...getAuthHeader()
        }
    });

    if(!response.ok){
        throw new Error('Failed to fetch notices')
    }

    return await response.json();
}

export const deleteNotice = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
             ...getAuthHeader()
        }
    });

    if(!response.ok){
        throw new Error('Failed to delete notice')
    }

    return await response.json();
}
