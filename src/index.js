export const chunk = (arr, size) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

export const flatten = (arr) => arr.reduce((acc, val) => 
  Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []);

export const pick = (obj, keys) => 
  keys.reduce((result, key) => {
    if (key in obj) result[key] = obj[key];
    return result;
  }, {});

export default { chunk, flatten, pick };