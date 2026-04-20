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

  test('Debe devolver Isosceles cuando los dos primeros lados son iguales', () => {
    // Arrange
    const a = 5, b = 5, c = 8;
    // Act
    const result = clasificarTriangulo(a, b, c);
    // Assert
    expect(result).toBe('Isósceles');
  });

  test('Debe devolver Isosceles cuando el primer y tercer lado son iguales', () => {
    // Arrange
    const a = 5, b = 8, c = 5;
    // Act
    const result = clasificarTriangulo(a, b, c);
    // Assert
    expect(result).toBe('Isósceles');
  });

  test('Debe devolver Escaleno para lados diferentes validos', () => {
    // Arrange
    const a = 3, b = 4, c = 5;
    // Act
    const result = clasificarTriangulo(a, b, c);
    // Assert
    expect(result).toBe('Escaleno');
  });

  test('Debe lanzar error si un lado es 0', () => {
    // Arrange
    const a = 0, b = 5, c = 5;
    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Longitudes no validas');
  });

  test('Debe lanzar error si un lado es negativo', () => {
    // Arrange
    const a = -1, b = 5, c = 5;
    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Longitudes no validas');
  });

  test('Debe lanzar error si los lados forman una linea plana', () => {
    // Arrange
    const a = 1, b = 2, c = 3;
    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('No es un triangulo');
  });

  test('Debe lanzar error si un lado es mucho mas grande que los otros', () => {
    // Arrange
    const a = 1, b = 2, c = 10;
    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('No es un triangulo');
  });
});