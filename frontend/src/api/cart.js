const BASE_URL = "http://127.0.0.1:8000/api/cart";

// 🔹 Get cart from backend (used on login / refresh)
export async function getCart() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/get/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch cart");
  }

  return await response.json();
}

// 🔹 Replace cart (used ONLY once: guest → user merge)
export async function replaceCart(cart) {
  const token = localStorage.getItem("token");

  await fetch(`${BASE_URL}/replace/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ cart }),
  });
}

// 🔹 Save cart (used for normal add / remove / + / -)
export async function setCartBackend(cart) {
  const token = localStorage.getItem("token");

  await fetch(`${BASE_URL}/set/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ cart }),
  });
}
