// utils/dateUtils.ts

export const toBengaliDigits = (number: string | number): string => {
  const bengaliDigits: { [key: string]: string } = {
    "0": "০",
    "1": "১",
    "2": "২",
    "3": "৩",
    "4": "৪",
    "5": "৫",
    "6": "৬",
    "7": "৭",
    "8": "৮",
    "9": "৯",
  };

  return number
    .toString()
    .split("")
    .map((digit) => bengaliDigits[digit] || digit) // Replace digits with Bengali digits
    .join("");
};

export const getBengaliDate = (date: Date): string => {
  const day: string = date.getDate().toString().padStart(2, "0");
  const month: string = (date.getMonth() + 1).toString().padStart(2, "0");
  const year: string = date.getFullYear().toString();

  const formattedDate: string = `${day}/${month}/${year}`;
  return toBengaliDigits(formattedDate);
};
