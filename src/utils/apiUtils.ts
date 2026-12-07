interface Options {
  body?: Record<string, string>;
  headers?: Record<string, string>;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
}

export const buildFetchOptions = (options: Options) => {
  const {
    body = {},
    method = 'GET',
    headers = { 'Content-Type': 'application/json;' },
  } = options;
  return { body: JSON.stringify(body), method, headers };
}
