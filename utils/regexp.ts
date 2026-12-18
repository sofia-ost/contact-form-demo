export function charIsLetter(char: string) {
  if (typeof char !== 'string') {
    return false;
  }

  return /^[a-z]+$/i.test(char);
}
