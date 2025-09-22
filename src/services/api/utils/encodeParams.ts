export function encodeParams(params: {
  [key: string]: number | string | boolean | null | undefined;
}): string {
  const urlParameters = Object.keys(params)
    .map((key) => {
      const value = params[key];
      return value !== undefined &&
        value !== null &&
        (typeof value === 'string' ||
          typeof value === 'number' ||
          typeof value === 'boolean')
        ? `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
        : '';
    })
    .filter(Boolean)
    .join('&');

  return `?${urlParameters}`;
}

export interface DataParam {
  name: string;
  value?: number | string;
}

export function generateParams(data?: DataParam[], isFirst?: boolean): string {
  if (!data || data.length === 0) return '';
  const urlParameters = data
    .map((item) => {
      return item.value &&
        (typeof item.value === 'string' || typeof item.value === 'number')
        ? `${encodeURIComponent(item.name)}=${encodeURIComponent(item.value)}`
        : '';
    })
    .filter(Boolean)
    .join('&');

  return `${isFirst ? '?' : '&'}${urlParameters}`;
}
