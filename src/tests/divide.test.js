import divide from '../helper/divide'

describe('divide', () => {

    //I. Comprobar que el tipo que devuelve es un número
    it('debe retornar un número si la división es válida', () => {
        const result = divide(10, 2);
        //Usamos typeof para ver el tipo de dato y .toBe para igualdad estricta
        expect(typeof result).toBe('number');
    });

    //II. Comprobar que si entra una string te devuelve null
    it('debe retornar null si algún parámetro es un string', () => {
        const result = divide(10, 'hola');
        //Según el código fuente, si no son números retorna null
        //Usamos .toBe(null) para verificarlo
        expect(result).toBe(null);
    });

    //III. Comprobar que realiza la división de 10 y 2
    it('debe realizar la división exacta de 10 y 2', () => {
        const result = divide(10, 2);
        //Esperamos que el resultado sea exactamente 5
        expect(result).toBe(5);
    });

    //IV. Comprobar que realiza la división de 10 y 4
    it('debe realizar la división decimal de 10 y 4', () => {
        const result = divide(10, 4);
        //10 / 4 es 2,5 usamos .toBe(2.5)
        expect(result).toBe(2.5);
    });

    //V. Comprobar que la división de cualquier número y 0 te devuelve null
    it('debe retornar null si el divisor es 0', () => {
        const result = divide(5, 0);
        //la función tiene un if (n2 === 0) return null
        expect(result).toBe(null);
    });

});
