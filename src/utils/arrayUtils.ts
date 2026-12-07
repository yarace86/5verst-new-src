/**
 * The function splits an array into chunks of new arrays
 * @param {<T>[]} array
 * @param {number} size
 * @returns {<T>[]}
 * ```js
 * chunkArray(['foo', 'bar', 'hello', 'world', 'js', 'react']) // -> [['foo', 'bar', 'hello'], ['world', 'js', 'react']]
 * ```
 */
export const chunkArray = <T>(array: T[] = [], size: number): T[][] => {
  let output: T[][] = [];
  const chunk = Math.ceil(array.length / size);
  for (let i = 0; i < size; i += 1) {
    const start = i * chunk;
    output = [...output, [...array].slice(start, start + chunk)];
  }
  return output;
}
