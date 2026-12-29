const generateID = (): string => {
  const charArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  let id = "";
  for (let i = 0; i < 4; i++) {
    const randomIdx = Math.round(Math.random() * charArr.length);
    const randomChar = String(charArr[randomIdx]);

    id += randomChar;
  }

  return id;
};

export default generateID;
