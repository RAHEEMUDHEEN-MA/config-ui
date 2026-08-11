export function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
  return null;
}

export function setCookie(name, value, days = 7) {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = "; expires=" + date.toUTCString();
  }
  const host = window.location.hostname;
  let domainAttribute = "";
  if (host.includes('.')) {
    const parts = host.split('.');
    if (parts.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      const parentDomain = parts.slice(-2).join('.');
      domainAttribute = `; domain=.${parentDomain}`;
    }
  }
  document.cookie = `${name}=${encodeURIComponent(value || "")}${expires}; path=/${domainAttribute}; Secure; SameSite=Lax`;
}

export function eraseCookie(name) {
  const host = window.location.hostname;
  let domainAttribute = "";
  if (host.includes('.')) {
    const parts = host.split('.');
    if (parts.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      const parentDomain = parts.slice(-2).join('.');
      domainAttribute = `; domain=.${parentDomain}`;
    }
  }
  document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
  if (domainAttribute) {
    document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT${domainAttribute};`;
  }
}
