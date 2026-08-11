const hostname = window.location.hostname;
export const isLocalDeployment = hostname === 'localhost' || hostname === '127.0.0.1' || /^[0-9.]+$/.test(hostname);
