let mascotas = [];
let indiceActual = -1;

const btnHeaderAgregar = document.getElementById("btnHeaderAgregar");
const btnCentroAgregar = document.getElementById("btnCentroAgregar");
const vistaVacia = document.getElementById("vistaVacia");
const gridMascotas = document.getElementById("gridMascotas");

const modalFormulario = document.getElementById("modalFormulario");
const modalEliminar = document.getElementById("modalEliminar");
const tituloModal = document.getElementById("tituloModal");

const btnCerrarForm = document.getElementById("btnCerrarForm");
const btnCerrarEliminar = document.getElementById("btnCerrarEliminar");

const btnAceptarForm = document.getElementById("btnAceptarForm");
const btnCancelarForm = document.getElementById("btnCancelarForm");
const btnConfirmarEliminar = document.getElementById("btnConfirmarEliminar");
const btnCancelarEliminar = document.getElementById("btnCancelarEliminar");

function renderizar() {
  if (mascotas.length === 0) {
    btnHeaderAgregar.style.display = "none";
    gridMascotas.style.display = "none";
    vistaVacia.style.display = "flex";
  } else {
    btnHeaderAgregar.style.display = "block";
    vistaVacia.style.display = "none";
    gridMascotas.style.display = "grid";
    gridMascotas.innerHTML = "";

    mascotas.forEach((mascota, index) => {
      gridMascotas.innerHTML += `
                <div class="card">
                    <div class="icon-btn icon-edit" onclick="abrirEditar(${index})">
                        <span>📝</span> Editar
                    </div>
                    <div class="icon-btn icon-del" onclick="abrirEliminar(${index})">
                        <span>☠️</span> Borrar
                    </div>
                    <div class="img-container">
                        <img src="${mascota.foto}" class="card-img">
                    </div>
                    <div class="card-body">
                        <h3>${mascota.nombre} ${mascota.apellido}</h3>
                        <p>${mascota.telefono} | ${mascota.correo}</p>
                        <p>${mascota.pais}</p>
                        <p>${mascota.descripcion}</p>
                    </div>
                </div>
            `;
    });
  }
}

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("apellido").value = "";
  document.getElementById("correo").value = "";
  document.getElementById("telefono").value = "";
  document.getElementById("pais").value = "";
  document.getElementById("urlFoto").value = "";
  document.getElementById("descripcion").value = "";
}

function abrirAgregar() {
  indiceActual = -1;
  tituloModal.innerText = "Agregar Mascota";
  limpiarFormulario();
  modalFormulario.style.display = "flex";
}

window.abrirEditar = function (index) {
  indiceActual = index;
  tituloModal.innerText = "Editar Mascota";

  let mascota = mascotas[index];
  document.getElementById("nombre").value = mascota.nombre;
  document.getElementById("apellido").value = mascota.apellido;
  document.getElementById("correo").value = mascota.correo;
  document.getElementById("telefono").value = mascota.telefono;
  document.getElementById("pais").value = mascota.pais;
  document.getElementById("urlFoto").value = mascota.foto;
  document.getElementById("descripcion").value = mascota.descripcion;

  modalFormulario.style.display = "flex";
};

window.abrirEliminar = function (index) {
  indiceActual = index;
  modalEliminar.style.display = "flex";
};

btnAceptarForm.addEventListener("click", function () {
  let valNombre = document.getElementById("nombre").value.trim();
  let valApellido = document.getElementById("apellido").value.trim();
  let valCorreo = document.getElementById("correo").value.trim();
  let valTelefono = document.getElementById("telefono").value.trim();
  let valPais = document.getElementById("pais").value;
  let valFoto = document.getElementById("urlFoto").value.trim();
  let valDescripcion = document.getElementById("descripcion").value.trim();

  if (
    valNombre === "" ||
    valApellido === "" ||
    valCorreo === "" ||
    valTelefono === "" ||
    valPais === "" ||
    valFoto === "" ||
    valDescripcion === ""
  ) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  if (isNaN(valTelefono)) {
    alert("El número de teléfono solo debe contener números.");
    return;
  }

  let nuevaMascota = {
    nombre: valNombre,
    apellido: valApellido,
    correo: valCorreo,
    telefono: valTelefono,
    pais: valPais,
    foto: valFoto,
    descripcion: valDescripcion,
  };

  if (indiceActual === -1) {
    mascotas.push(nuevaMascota);
  } else {
    mascotas[indiceActual] = nuevaMascota;
  }

  modalFormulario.style.display = "none";
  renderizar();
});

btnConfirmarEliminar.addEventListener("click", function () {
  mascotas.splice(indiceActual, 1);
  modalEliminar.style.display = "none";
  renderizar();
});

btnCancelarForm.addEventListener("click", function () {
  modalFormulario.style.display = "none";
});

btnCerrarForm.addEventListener("click", function () {
  modalFormulario.style.display = "none";
});

btnCancelarEliminar.addEventListener("click", function () {
  modalEliminar.style.display = "none";
});

btnCerrarEliminar.addEventListener("click", function () {
  modalEliminar.style.display = "none";
});

btnHeaderAgregar.addEventListener("click", abrirAgregar);
btnCentroAgregar.addEventListener("click", abrirAgregar);

renderizar();
