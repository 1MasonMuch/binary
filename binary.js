function binarycalc(binary) {
  let decimal = 0;

  const reverse = binary.split(``).reverse().join(``);
  for (let i = 0; i < reverse.length; i++) {
    if ((reverse[i] = 1)) {
      decimal += 2 ** i;
    }
  }
  console.log(decimal);
}

binarycalc("10101");
