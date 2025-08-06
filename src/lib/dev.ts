export const getTourflowSystemDomain = () => {
  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : process.env.NEXT_PUBLIC_TOURFLOW_SYSTEM;
};
export const getTourflowSystemWebsiteDomain = () => {
  return process.env.NEXT_PUBLIC_SITE_DOMAIN || "";
};
export const getDomain = () => {
  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : process.env.NEXT_PUBLIC_SITE_DOMAIN;
};

export const getTourFlowDomain = () => {
  return process.env.NEXT_PUBLIC_TOURFLOW_DOMAIN;
};
