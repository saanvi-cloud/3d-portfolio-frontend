const BASE_URL = "https://threed-portfolio-backend-prsg.onrender.com";

export const sendContactMessage = async (data) => {
  const response = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Failed to send message");
  }

  return response.json();
};