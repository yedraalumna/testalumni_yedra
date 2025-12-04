import isapple from '../helper/isapple'

describe('isapple', () => {

    //I. Comprobar que devuelve un tipo boolean
    it('debe devolver un resultado de tipo boolean', () => {
        const result = isapple('manzana');
        //Usamos typeof para ver el tipo y .toBe para asegurar que es 'boolean'
        expect(typeof result).toBe('boolean'); 
    });

    //II. Comprobar que si entra 'manzana' devuelve true
    it('debe devolver true si entra la string manzana', () => {
        const result = isapple('manzana');
        //Esperamos que sea true
        expect(result).toBe(true); 
    });

    //III. Comprobar que si entra otra string devuelve false
    it('debe devolver false si entra una string que no sea manzana', () => {
        const result = isapple('pera');
        //Esperamos que sea false
        expect(result).toBe(false); 
    });

});
