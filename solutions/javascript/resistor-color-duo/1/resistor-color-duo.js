//
// This is only a SKELETON file for the 'Resistor Color Duo' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const decodedValue = (pColors) => {
  let colors = ["black","brown","red","orange","yellow","green","blue","violet","grey","white"];
  let value1 = colors.indexOf(pColors[0]);
  let value2 = colors.indexOf(pColors[1]);
  let result = value1 + "" + value2;
  return parseInt(result, 10);
};
