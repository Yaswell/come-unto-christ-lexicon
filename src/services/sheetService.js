export const fetchTerms = async () => {
  const res = await fetch(
    "https://opensheet.elk.sh/1xqjYdDGbDp_mHQfBZ74cxUgoNnLk35grHvii84j2b38/Hoja1",
  );
  const data = await res.json();
  return data;
};
