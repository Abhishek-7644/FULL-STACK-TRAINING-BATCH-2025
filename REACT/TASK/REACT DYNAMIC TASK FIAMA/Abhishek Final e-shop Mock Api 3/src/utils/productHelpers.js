export const formatCategory = (value = "", fallback = "") => {
  const category = value || fallback;
  return String(category)
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
