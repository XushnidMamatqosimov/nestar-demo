export const propertySquare = Array.from({ length: 21 }, (_, index) => index * 25);
export const propertyYears = Array.from(
  { length: new Date().getFullYear() - 1970 + 1 },
  (_, index) => 1970 + index,
);
