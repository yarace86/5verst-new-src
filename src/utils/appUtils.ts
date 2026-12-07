interface Env {
  API_URL: string;
}

export const getEnv = (key: keyof Env) => {
  const env = (process.env || {}) as unknown as Env;
  return env[key];
}
