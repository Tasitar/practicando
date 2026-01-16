    function MostrarDatos()
    {
        let nombre = document.getElementById('nombre').value;
        let apellido = document.getElementById('apellido').value;
        let telefono = document.getElementById('telefono').value;
        let edad = document.getElementById('edad').value;
        

        let mensaje = `
        <h3> Datos Ingresados: </h3>
        <p> Nombre completo: ${nombre} ${apellido}</p>
        <p> telefono: ${telefono} </p>
        <p> edad: ${edad} </p>
        `
document.getElementById('resultado').innerHTML = mensaje;
    }