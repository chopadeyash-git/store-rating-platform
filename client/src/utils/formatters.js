export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatRating = (value) => {
  if (value === null || value === undefined) return "No ratings";
  return `${parseFloat(value).toFixed(1)} / 5`;
};

export const getErrorMessage = (error) => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.message) return error.message;
  return "An unexpected error occurred.";
};

export const truncate = (str, maxLen = 50) => {
  if (!str) return "";
  return str.length > maxLen ? str.slice(0, maxLen) + "…" : str;
};
