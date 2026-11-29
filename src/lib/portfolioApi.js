const API_URL = "http://127.0.0.1:5000/api";

export async function getPortfolio() {
  const response = await fetch(`${API_URL}/portfolio`);

  if (!response.ok) {
    throw new Error("Unable to load portfolio data");
  }

  return response.json();
}

export async function getPortfolioSection(section) {
  const response = await fetch(
    `${API_URL}/portfolio/${encodeURIComponent(section)}`
  );

  if (!response.ok) {
    throw new Error("Unable to load portfolio section");
  }

  const result = await response.json();
  return result.content;
}

export async function saveContactMessage(form) {
  const response = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(form)
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Unable to submit message");
  }

  return result;
}
