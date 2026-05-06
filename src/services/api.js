const API_URL = "https://api.freeapi.app/api/v1/public/cats/cat/random";

export const fetchRandomCat = async () => {
  const res = await fetch(API_URL);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch cat");
  }

  return data;
};