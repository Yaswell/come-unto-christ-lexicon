export const filterData = (data, search) => {
  if (!search) return data;

  return data.filter((item) =>
    Object.values(item).some((val) =>
      val?.toLowerCase().includes(search.toLowerCase()),
    ),
  );
};
