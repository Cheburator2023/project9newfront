const env = process.env.NODE_ENV;

export async function getConfig() {
  if (env === 'production') {
    const response = await fetch('/config.json');

    // eslint-disable-next-line no-return-await
    return await response.json();
  }

  // eslint-disable-next-line import/no-dynamic-require, global-require
  return require(`./${env}.json`);
}
