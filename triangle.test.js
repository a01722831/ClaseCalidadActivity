const clasificarTriangulo = require('./triangle');

describe('Pruebas de Clasificacion de Triangulos', () => {

  // Test Valid Equivalence Classes
  test('Debe devolver Equilatero cuando todos los lados son iguales', () => {
    // Arrange
    const a = 5, b = 5, c = 5;
    // Act
    const result = clasificarTriangulo(a, b, c);
    // Assert
    expect(result).toBe('Equilatero');
  });

  test('Debe devolver Isosceles cuando dos lados son iguales', () => {
    expect(clasificarTriangulo(5, 5, 8)).toBe('Isosceles');
    expect(clasificarTriangulo(5, 8, 5)).toBe('Isósceles'); 
  });

  test('Debe devolver Escaleno para lados diferentes validos', () => {
    expect(clasificarTriangulo(3, 4, 5)).toBe('Escaleno');
  });

  test('Debe lanzar error si un lado es 0 o negativo', () => {
    expect(() => clasificarTriangulo(0, 5, 5)).toThrow('Longitudes no validas');
    expect(() => clasificarTriangulo(-1, 5, 5)).toThrow('Longitudes no validas');
  });

  test('Debe lanzar error si los lados no forman un triangulo (Borde)', () => {
    // Caso donde un lado es igual a la suma de los otros (Linea plana)
    expect(() => clasificarTriangulo(1, 2, 3)).toThrow('No es un triangulo');
    // Caso donde un lado es mucho mas grande
    expect(() => clasificarTriangulo(1, 2, 10)).toThrow('No es un triangulo');
  });
});