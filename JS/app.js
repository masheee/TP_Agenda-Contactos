import Contacto from "./contacto.js";
import { validarCantidadCaracteres, validarEmail, validarTelefono, validarURL } from "./validaciones.js";

// elementos del DOM
const btnAgregarContacto = document.getElementById("btnAgregarContacto");
const modalTitulo = document.getElementById("contactoModalLabel");
const modalFormularioContacto = new bootstrap.Modal(
  document.getElementById("contactoModal")
);
const seccionTabla = document.getElementById("seccionTablaContactos");
const seccionDetalle = document.getElementById("seccionDetalleContacto");

const formularioContacto = document.getElementById("formContacto");
const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const inputEmail = document.getElementById("email");
const inputTelefono = document.getElementById("telefono");
const inputDireccion = document.getElementById("direccion");
const inputNotas = document.getElementById("notas");
const inputImagen = document.getElementById("imagen");
const inputPuestoTrabajo = document.getElementById("puestoTrabajo");
const inputEmpresa = document.getElementById("empresa");
const tbody = document.querySelector("#tablaContactosBody");
let estoyCreando = true;
let idContacto = null;
// verificar si el localstorage tiene contactos, si no tiene hago un array vacio
const agenda = JSON.parse(localStorage.getItem("agendaKey")) || [];
//Funciones

const guardarLocalstorage = () => {
  localStorage.setItem("agendaKey", JSON.stringify(agenda));
};

const crearContacto = () => {
  //todo Agregar validaciones
  if (validacion()) {
    //se carga la imagen por defecto en el caso de no agregar un URL valido
    const imagenURL = imagenDefecto(inputImagen.value);
    //buscar los datos del formulario y crear un objeto contacto
    const contactoNuevo = new Contacto(
      inputNombre.value,
      inputApellido.value,
      inputTelefono.value,
      inputEmail.value,
      imagenURL,
      inputEmpresa.value,
      inputPuestoTrabajo.value,
      inputDireccion.value,
      inputNotas.value
    );
    //guardar el contacto en la agenda de contactos
    agenda.push(contactoNuevo);
    //guardar la agenda en el localstorage
    guardarLocalstorage();
    //mostrar un mensaje al usuario final
    Swal.fire({
      title: "Contacto creado",
      text: `El contacto ${inputNombre.value} fue creado correctamente.`,
      icon: "success",
      confirmButtonText: "Ok",
    });
    //limpiar el formulario
    limpiarFormulario();
    tbody.innerHTML = ""
    cargarContactos()
  }else{
      console.log('hay errores en la validacion')
  }
};

function limpiarFormulario() {
  formularioContacto.reset();
}

const cargarContactos = () => {
  const sinContacto = document.getElementById("noContacto");

  //verificar si tengo contactos para cargar
  if (agenda.length !== 0) {
    //agrega la clase "d-none" en el caso de haber contactos
    sinContacto.classList.add("d-none")
    //recorrer mi agenda y por cada elemento de la agenda
    agenda.map((itemContacto, indice) => dibujarFila(itemContacto, indice + 1));
  } else {
    // muestra el div si no hay contactos
    sinContacto.classList.remove("d-none")
  }
  // si tengo, tengo que dibujar las filas en la tabla
};

const dibujarFila = (itemContacto, fila) => {
  tbody.innerHTML += `
     <tr>
                <th scope="row">${fila}</th>
                <td>${itemContacto.nombre}</td>
                <td>${itemContacto.apellido}</td>
                <td>${itemContacto.telefono}</td>
                <td>
                  <img
                    src=${itemContacto.imagen}
                    alt=${itemContacto.nombre}
                    class="img-thumbnail img-table"
                  />
                </td>
                <td>
                  <button
                    type="button"
                    class="btn btn-info btn-sm me-2 btn-ver-detalle"
                    onclick="mostrarDetalleContacto('${itemContacto.id}')"
                  >
                    <i class="bi bi-eye"></i>
                  </button>
                  <button
                    type="button"
                    class="btn btn-warning btn-sm me-2 btn-editar"
                    onclick="prepararContacto('${itemContacto.id}')"
                  >
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button
                    type="button"
                    class="btn btn-danger btn-sm btn-borrar"
                    onclick="borrarContacto('${itemContacto.id}')"
                  >
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
    `;
};

window.mostrarDetalleContacto = (id) => {
  // Buscar contacto
  const contacto = agenda.find(c => c.id === id);

  // Llenar los campos del detalle
  document.getElementById("detalleFoto").src = contacto.imagen;
  document.getElementById("detalleNombreApellido").innerText = `${contacto.nombre} ${contacto.apellido}`;
  document.getElementById("detalleEmail").innerText = contacto.email;
  document.getElementById("detalleTelefono").innerText = contacto.telefono;
  document.getElementById("detalleEmailInfo").innerText = contacto.email;
  document.getElementById("detalleCompany").innerText = contacto.empresa || "Sin empresa";
  document.getElementById("detalleJobTitle").innerText = contacto.puestoTrabajo || "Sin puesto";
  document.getElementById("detalleLocation").innerText = contacto.direccion || "Sin dirección";
  document.getElementById("detalleNotes").innerText = contacto.notas || "Sin notas";

  // Cambiar visibilidad
  seccionTabla.classList.add("d-none");
  seccionDetalle.classList.remove("d-none");
};

// Botón "Volver"
document.getElementById("btnVolverLista").addEventListener("click", () => {
  seccionDetalle.classList.add("d-none");
  seccionTabla.classList.remove("d-none");
});

window.borrarContacto = (id) => {
  Swal.fire({
    title: "Estas seguro de eliminar el contacto",
    text: "No puedes revertir este paso",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Borrar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      // aqui agrego la logica para borrar
      // tengo que buscar en que posicion esta el contacto con el id que quiero borrar
      const indiceContacto = agenda.findIndex((contacto) => contacto.id === id);
      // con splice borramos el elemento de determinada posicion del array
      agenda.splice(indiceContacto, 1);
      //actualizar el localstorage
      guardarLocalstorage();
      //actualizar la tabla
      tbody.innerHTML = ""
      //todoL: actualizar el numero de fila del array.
      cargarContactos()

      Swal.fire({
        title: "Contacto eliminado",
        text: "El contacto fue eliminado satisfactoriamente",
        icon: "success",
      });
    }
  });
};

window.prepararContacto = (id) => {
  // todo: modificar el titulo del formulario
  //cargar los datos del contacto para que los vea el usuario
  const contactoBuscado = agenda.find((contacto) => contacto.id === id);
  //mostrar los datos del contacto en el form
  inputNombre.value = contactoBuscado.nombre;
  inputApellido.value = contactoBuscado.apellido;
  inputEmail.value = contactoBuscado.email;
  inputDireccion.value = contactoBuscado.direccion;
  inputEmpresa.value = contactoBuscado.empresa;
  inputImagen.value = contactoBuscado.imagen;
  inputNotas.value = contactoBuscado.notas;
  inputPuestoTrabajo.value = contactoBuscado.puestoTrabajo;
  inputTelefono.value = contactoBuscado.telefono;
  idContacto = id;
  //cambio la variable que controla el crear/editar
  estoyCreando = false;
  //cambiar titulo del modal
  modalTitulo.innerText = "Editar contacto"
  //abrir el modal
  modalFormularioContacto.show();
};

const editarContacto = () => {
  //buscar en que posicion del array esta el contacto con ID
  const indiceContacto = agenda.findIndex(
    (contacto) => contacto.id === idContacto
  );
  //modificar el contacto
  agenda[indiceContacto].nombre = inputNombre.value;
  agenda[indiceContacto].apellido = inputApellido.value;
  agenda[indiceContacto].email = inputEmail.value;
  agenda[indiceContacto].telefono = inputTelefono.value;
  agenda[indiceContacto].imagen = inputImagen.value;
  //  todo: agregar el resto de los inputs
  //actualizar el localstorage
  guardarLocalstorage();
  //actualizar fila de la tabla

  //cerrar el modal
  modalFormularioContacto.hide();

  // todo: mostrar una ventana de sweetalert para indicar que el contacto fue editado correctamente.
  Swal.fire({
  title: "Contacto editado!",
  text: "El contacto se editó correctamente",
  icon: "success",
  draggable: true
  });

};

const validacion = () => {
  let datosValidos = true;
  if (!validarCantidadCaracteres(inputNombre, 2, 50)) {
    datosValidos = false;
  }
  if (!validarCantidadCaracteres(inputApellido, 3, 50)) {
    datosValidos = false;
  }
  if (!validarEmail(inputEmail)) {
    datosValidos = false;
  }

  //todo: agregar el resto de validaciones

  if (!validarTelefono(inputTelefono)) {
     datosValidos = false;
  }
  if (!validarURL(inputImagen)) {
    datosValidos = false; 
  }
  if (inputEmpresa.value.trim() !== "" && !validarCantidadCaracteres(inputEmpresa, 2, 50)) {
    datosValidos = false;
  }
  if (inputPuestoTrabajo.value.trim() !== "" && !validarCantidadCaracteres(inputPuestoTrabajo, 2, 50)) {
    datosValidos = false;
  }
  if (inputDireccion.value.trim() !== "" && !validarCantidadCaracteres(inputDireccion, 2, 100)) {
    datosValidos = false;
  }
  if (inputNotas.value.trim() !== "" && !validarCantidadCaracteres(inputNotas, 2, 300)) {
    datosValidos = false;
  }

  return datosValidos;
};

const imagenDefecto = (url) => {
    if (url.trim() === '') {
        // Devuelve el link directamente si el campo esta vacio.
        return 'https://thumbs.dreamstime.com/b/vector-de-perfil-avatar-predeterminado-foto-usuario-medios-sociales-icono-183042379.jpg';
    }
    return url;
};

//manejadores de eventos
btnAgregarContacto.addEventListener("click", () => {
  limpiarFormulario();
  estoyCreando = true;
  modalTitulo.innerText = "Agregar contacto";
  modalFormularioContacto.show();
});

formularioContacto.addEventListener("submit", (e) => {
  e.preventDefault();
  //aqui tengo que crear/editar un contacto
  if (estoyCreando) {
    crearContacto();
  } else {
    editarContacto();
  }
});

cargarContactos();