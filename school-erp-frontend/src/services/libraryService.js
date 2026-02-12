const API_URL = "http://localhost:5000/api/library/books";

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.token) {
    return { Authorization: `Bearer ${user.token}` };
  } else {
    return {};
  }
};

export const getBooks = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      ...getAuthHeader(),
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  return await response.json();
};

export const createBook = async (bookData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    throw new Error("Failed to create book");
  }

  return await response.json();
};

export const updateBook = async (id, bookData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(bookData),
  });

  if (!response.ok) {
    throw new Error("Failed to update book");
  }

  return await response.json();
};

export const deleteBook = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      ...getAuthHeader(),
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete book");
  }

  return await response.json();
};

export const getTransactions = async () => {
    const response = await fetch("http://localhost:5000/api/library/transactions", {
        headers: { ...getAuthHeader() }
    });
    if (!response.ok) throw new Error("Failed to fetch transactions");
    return await response.json();
};

export const updateTransactionStatus = async (id, status) => {
    const response = await fetch(`http://localhost:5000/api/library/transactions/${id}`, {
        method: "PUT",
        headers: { 
            "Content-Type": "application/json",
            ...getAuthHeader() 
        },
        body: JSON.stringify({ status })
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Failed to update transaction");
    }
    return await response.json();
};
