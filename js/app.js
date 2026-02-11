const API = "https://698bfca321a248a27360287d.mockapi.io/api/testing/dispositivos_IoT";

// CARGAR DATOS
async function cargarDatos() {
  const res = await fetch(API);
  const data = await res.json();

  const tabla = document.getElementById("tabla");
  tabla.innerHTML = "";

  data.forEach(d => {
    tabla.innerHTML += `
      <tr>
        <td>${d.id}</td>
        <td>${d.direccionTexto}</td>
        <td>${d.direccionCode}</td>
        <td>${d.deviceName}</td>
        <td>${d.ipClient}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick='editar(${JSON.stringify(d)})'>✏️</button>
          <button class="btn btn-danger btn-sm" onclick="eliminar(${d.id})">🗑️</button>
        </td>
      </tr>
    `;
  });
}

// GUARDAR
async function guardar() {
  const id = document.getElementById("id").value;

  const dispositivo = {
    direccionTexto: document.getElementById("direccionTexto").value,
    direccionCode: Number(document.getElementById("direccionCode").value),
    deviceName: document.getElementById("deviceName").value,
    ipClient: document.getElementById("ipClient").value,
    dateTime: new Date().toISOString()
  };

  if (id === "") {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dispositivo)
    });
  } else {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dispositivo)
    });
  }

  limpiar();
  cargarDatos();
}

// ELIMINAR
async function eliminar(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  cargarDatos();
}

// EDITAR
function editar(d) {
  document.getElementById("id").value = d.id;
  document.getElementById("direccionTexto").value = d.direccionTexto;
  document.getElementById("direccionCode").value = d.direccionCode;
  document.getElementById("deviceName").value = d.deviceName;
  document.getElementById("ipClient").value = d.ipClient;
}

// LIMPIAR
function limpiar() {
  document.getElementById("id").value = "";
  document.getElementById("direccionTexto").value = "";
  document.getElementById("direccionCode").value = "";
  document.getElementById("deviceName").value = "";
  document.getElementById("ipClient").value = "";
}

cargarDatos();
