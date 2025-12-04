import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";

describe('FormUsuario componente', () => {

    let textField;
    let button;
    let cabecera;

    beforeEach(() => {
        render(<FormUsuario />);
        
        //Buscamos el campo de texto por su etiqueta (Label="Nombre")
        //Material UI enlaza el label con el input automáticamente.
        textField = screen.getByLabelText('Nombre');
        
        //Buscamos el botón
        button = screen.getByRole('button', { name: 'Submit' });

        //Buscamos la cabecera h2
        cabecera = screen.getByRole('heading', { level: 2, name: 'Rellena el formulario' });
    });

    //a) Comprueba que se renderiza el botón
    it('se renderiza el botón', () => {
        expect(button).toBeInTheDocument();
    });

    //b) Comprueba que se renderiza el campo de texto
    it('se renderiza el campo de texto', () => {
        expect(textField).toBeInTheDocument();
    });

    //c) Comprueba que se renderiza la cabecera de nivel 2
    it('se renderiza la cabecera h2', () => {
        expect(cabecera).toBeInTheDocument();
    });

    //d) Test de interacción completo
    it('el campo de texto se borra cuando el usuario escribe y pulsa el botón', async () => {
        
        //1. Inicializar el userevent
        const user = userEvent.setup();

        //2. Simular que el usuario borra el campo (usando clear), aunque esté vacío al principio
        await user.clear(textField);

        //3. Simular que el usuario escribe su nombre (usando type)
        await user.type(textField, 'Yedra');
        
        //Comprobamos que se ha escrito bien antes de borrarlo
        expect(textField).toHaveValue('Yedra');

        //4. Simular que el usuario pica el botón (usando click)
        await user.click(button);

        //Comprobar que el campo de texto está vacío de nuevo
        expect(textField).toHaveValue('');
    });

});