import { render, screen } from "@testing-library/react";

//Importamos el componente
import TextBox2 from "../components/TextBox2"; 
import userEvent from "@testing-library/user-event";

describe('TextBox2 componente', () => {

    let box;
    let button;

    beforeEach(() => {
        render(<TextBox2 />); 
        
        //Buscamos la caja por su rol
        box = screen.getByRole('caja', { name: 'es una caja' });
        
        //cambiamos el texto del boton para ser mas precisos con lo que queremos conseguir:
        button = screen.getByRole('button', { name: 'Pulsa para modificar el color del texto' });
    });

    //i) Comprobar que se renderiza la caja
    it('la caja de texto se encuentra en el documento', () => {
        //comprobamos si la <Box> está en nuestro documento
        expect(box).toBeInTheDocument();
    });

    //ii) Comprobar que se renderiza el botón
    it('el botón se encuentra en el documento', () => {
        expect(button).toBeInTheDocument();
    });
    
    //iii) Comprobar la interacción
    it('comprobar si al pulsar el botón cambia el color del texto', async () => {
        
        //Primero verificamos que el color inicial es rosa
        //usamos la propiedad 'color' (letra), NO 'backgroundColor'
        expect(box).toHaveStyle({
            color: 'rgb(255,192,203)'
        });

        //inicializamos el usuario y hacemos click
        const user = userEvent.setup();     
        await user.click(button);

        //comprobamos que al pulsar ha cambiado a negro
        expect(box).toHaveStyle({
            color: 'rgb(0,0,0)'
        });
    });
});
