export const isValidName = (name) => {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) {
    return false;
  }
  return words.every((word) => /^[A-Z]/.test(word));
};

export const isValidPassword = (password) => password.length >= 8 && /\d/.test(password);
