function clasificarTriangulo(a, b, c) {
  // Check for negative numbers or zeros
  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Longitudes no validas');
  }

  // The sum of two sides must be GREATER than the third
  if (a + b <= c || a + c <= b || b + c <= a) {
    throw new Error('No es un triangulo');
  }

  // Classification logic
  if (a === b && b === c) {
    return 'Equilatero';
  } else if (a === b || b === c || a === c) {
    return 'Isósceles';
  } else {
    return 'Escaleno';
  }
}

module.exports = clasificarTriangulo;