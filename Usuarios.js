class Usuario {
    constructor(nombre, edad, ocupacion) {
        this.nombre = nombre;
        this.edad = edad;
        this.ocupacion = ocupacion;
    }

    describir() {
        return `${this.nombre}, ${this.edad}, ${this.ocupacion}`;
    }

    generarHTML() {
        return `<div class="card">
                    <h2>${this.nombre}</h2>
                    <p>Edad: ${this.edad}</p>
                    <p>Ocupación: ${this.ocupacion}</p>
                </div>`;
    }

    EsAdulto (){
        return this.edad >=18
    }
}

function clasificarEdad(usuario) {
    if (usuario.edad < 18) {
        return "adolescente";
    } else if (usuario.edad < 60) {
        return "adulto";
    } else {
        return "adulto mayor";
    }
}

const usuarios = [];

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById('datos');
    const contenedor = document.getElementById('contenedorUsuarios');

    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombre = formulario.nombre.value;
        const edad = parseInt(formulario.edad.value);
        const ocupacion = formulario.ocupacion.value;

        const nuevoUsuario = new Usuario(nombre, edad, ocupacion);

        usuarios.push(nuevoUsuario);

        console.table(usuarios);

        mostrarUsuarios(usuarios);

        formulario.reset();

    });
    const botonFiltrar = document.getElementById('filtrarAdultos');

        botonFiltrar.addEventListener('click', () => {
        const adultos = usuarios.filter(usuario => usuario.EsAdulto());
        mostrarUsuarios(adultos);
    
    const botonMostrarTodos = document.getElementById('mostrarTodos');

        botonMostrarTodos.addEventListener('click', () => {
        mostrarUsuarios(usuarios);
});

});

});

function mostrarUsuarios(lista) {
    const contenedor = document.getElementById('contenedorUsuarios');
    contenedor.innerHTML = ""; // Limpiar antes de pintar
    lista.forEach((usuario) => {
        contenedor.innerHTML += usuario.generarHTML();
    });
}
