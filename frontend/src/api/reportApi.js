import api from "./axios";

export const getDailyReport = async (date) => {
  const response = await api.get("/reports/daily", {
    params: { date },
  });

  return response.data;
};

export const getMTDReport = async (date) => {
  const response = await api.get("/reports/mtd", {
    params: { date },
  });

  return response.data;
};

export const getMonthlyReport = async (date) => {
  const response = await api.get("/reports/monthly", {
    params: { date },
  });

  return response.data;
};
