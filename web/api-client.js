(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined') module.exports = api;
  if (root) root.PMSApiClient = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  function resolveApiBaseUrl({ isNative, config } = {}) {
    if (!isNative) return '';
    const value = config && config.apiBaseUrl;
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error('Android 应用未配置 HTTPS 服务端地址');
    }
    let url;
    try { url = new URL(value); } catch { throw new Error('Android 应用必须配置有效的 HTTPS 服务端地址'); }
    if (url.protocol !== 'https:') throw new Error('Android 应用必须配置 HTTPS 服务端地址');
    return url.origin + url.pathname.replace(/\/$/, '');
  }

  function toApiUrl(path, baseUrl) {
    return baseUrl ? baseUrl + path : path;
  }

  return { resolveApiBaseUrl, toApiUrl };
});
