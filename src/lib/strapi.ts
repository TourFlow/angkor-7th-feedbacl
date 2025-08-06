export const getCMSDomain = () => process?.env?.NEXT_PUBLIC_CMS_DOMAIN || "/";

export const fetchDataByGet = (url: string, params = {}) => {
  const param = `?${new URLSearchParams(params)}`;
  return `${getCMSDomain()}${url}${param.toString()}`;
};

export const fetchImage = (url: string) => {
  return `${getCMSDomain()}${url}`;
};
