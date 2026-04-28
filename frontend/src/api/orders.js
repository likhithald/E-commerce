const BASE_URL = "http://127.0.0.1:8000/api/orders";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Place an order (used after payment)
 */
export async function placeOrder() {
  const response = await fetch(`${BASE_URL}/place/`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Order error:", data);
    throw new Error("Order failed");
  }

  return data;
}

/**
 * Fetch logged-in user's order history
 */
export async function getMyOrders() {
  const response = await fetch(`${BASE_URL}/my/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Fetch orders error:", data);
    throw new Error("Failed to fetch orders");
  }

  return data;
}
