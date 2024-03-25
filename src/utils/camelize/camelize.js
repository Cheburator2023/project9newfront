const camelize = (str) => str.toLowerCase().replace(/_(.)/g, (letter) => letter[1].toUpperCase());

export default camelize;
