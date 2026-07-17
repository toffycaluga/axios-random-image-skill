import axios from "axios";

const API_URL = "https://picsum.photos/v2/list";

export const getRandomImage = async () => {
  const randomPage = Math.floor(Math.random() * 100) + 1;

  const response = await axios.get(API_URL, {
    params: {
      page: randomPage,
      limit: 1,
    },
  });

  return response.data[0];
};