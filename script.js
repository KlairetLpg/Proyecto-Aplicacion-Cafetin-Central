let INVENTARIO = [
    { id: 1, nombre: "Empanada de Queso", precio: 500, cat: "Empanadas", img: "empanada de queso.jpg" },
    { id: 2, nombre: "Empanada de Carne Mechada", precio: 500, cat: "Empanadas", img: "empanada de carne mechada.jpg" },
    { id: 3, nombre: "Empanada de Carne Molida", precio: 500, cat: "Empanadas", img: "empanada de carne molida.jpg" },
    { id: 4, nombre: "Empanada de Pollo", precio: 500, cat: "Empanadas", img: "empanada de pollo.jpg" },
    { id: 5, nombre: "Empanada de Pabellón", precio: 550, cat: "Empanadas", img: "empanada de pabellon.jpg" },
    { id: 6, nombre: "Empanada de Cazón", precio: 550, cat: "Empanadas", img: "empanada de cazon.jpg" },
    { id: 7, nombre: "Empanada Domino", precio: 500, cat: "Empanadas", img: "empanada domino.jpg" },
    { id: 8, nombre: "Empanada de Jamón y Queso", precio: 500, cat: "Empanadas", img: "empanada de jamon y queso.jpg" },
    { id: 9, nombre: "Pastelito Andino", precio: 450, cat: "Empanadas", img: "pastelitos andinos.jpg" },
    { id: 10, nombre: "Tequeños (5 u.)", precio: 500, cat: "Empanadas", img: "tequeños de queso.jpg" },
    { id: 11, nombre: "Café", precio: 60, cat: "Café", img: "cafe.jpg" },
    { id: 12, nombre: "Jugo de Naranja", precio: 550, cat: "Jugos", img: "jugo de naranja.jpg" },
    { id: 13, nombre: "Jugo de Guayaba", precio: 550, cat: "Jugos", img: "jugo de guayaba.jpg" },
    { id: 14, nombre: "Jugo de Piña", precio: 550, cat: "Jugos", img: "jugo de piña.jpg" },
    { id: 15, nombre: "Jugo de Mango", precio: 550, cat: "Jugos", img: "jugo de mango.jpg" },
    { id: 16, nombre: "Jugo de Fresa", precio: 600, cat: "Jugos", img: "jugo de fresa.jpg" },
    { id: 17, nombre: "Refresco de Toronja", precio: 650, cat: "Jugos", img: "refresco de toronja.jpg" },
    { id: 18, nombre: "Refresco de Uva", precio: 650, cat: "Jugos", img: "refresco de uva.jpg" },
    { id: 19, nombre: "Refresco de Naranja", precio: 650, cat: "Jugos", img: "refresco de naranja.jpg" },
    { id: 20, nombre: "Frescolita", precio: 650, cat: "Jugos", img: "frescolita.jpg" },
    { id: 21, nombre: "Coca-Cola", precio: 700, cat: "Jugos", img: "coca cola.jpg" },
    { id: 22, nombre: "Doritos", precio: 1400, cat: "Dulces", img: "doritos.jpg" },
    { id: 23, nombre: "Galleta Samba", precio: 400, cat: "Dulces", img: "galleta samba.jpg" },
    { id: 24, nombre: "Galleta Oreo", precio: 450, cat: "Dulces", img: "galleta oreo.jpg" },
    { id: 25, nombre: "Chocolate Savoy", precio: 450, cat: "Dulces", img: "chocolate savoy.jpg" },
    { id: 26, nombre: "Chocolate Cri Cri", precio: 450, cat: "Dulces", img: "chocolate cri cri.jpg" },
    { id: 27, nombre: "Chocolate Galak", precio: 450, cat: "Dulces", img: "chocolate galak.jpg" },
    { id: 28, nombre: "Chocolate Carré", precio: 650, cat: "Dulces", img: "chocolate carre.jpg" },
    { id: 29, nombre: "Galleta Belvita Hony", precio: 300, cat: "Dulces", img: "galleta belvita hony.jpg" },
    { id: 30, nombre: "Galleta Club Social", precio: 400, cat: "Dulces", img: "galleta club social.jpg" }
];

let COMENTARIOS = [
    { id: 101, autor: "Juan.Garcia.88", texto: "Muy buenas las empanadas! Super recomendadas :)." },
    { id: 102, autor: "R_Gomez_26", texto: "Amo el cafe que venden! el mejor para iniciar el dia!."},
    { id: 103, autor: "Ana_M_Rodriguez", texto: "Los pastelitos andinos son brutales, no me canso de ellos." }
];

let carrito = [], misCompras = [], listaCajaActual = [];
let puntosFijos = 150; 

document.getElementById('formulario-login').onsubmit = (evento) => {
    evento.preventDefault();
    const user = document.getElementById('usuario').value;
    const pass = document.getElementById('clave').value;
    
    if (user === "ClienteUCV" && pass === "Central_123") abrirVista('seccion-cliente', "Cliente", dibujarCatalogo);
    else if (user === "caja_01" && pass === "Cajero#123") abrirVista('seccion-cajero', "Cajero", dibujarCaja);
    else if (user === "adminRoot" && pass === "cafetinAdmin") abrirVista('seccion-admin', "Administrador", dibujarAdmin);
    else alert("Usuario o clave mala, intenta de nuevo");
};

function abrirVista(idSeccion, rol, cargarFuncion) {
    document.getElementById('seccion-login').style.display = 'none';
    document.getElementById('encabezado-principal').style.display = 'block';
    document.getElementById('contenido-app').style.display = 'block';
    
    let todasLasVistas = document.querySelectorAll('.vista-contenedor');
    todasLasVistas.forEach(v => v.style.display = 'none');
    
    document.getElementById(idSeccion).style.display = 'block';
    document.getElementById('quien-esta-conectado').innerText = "Sesión: " + rol;
    if (cargarFuncion) cargarFuncion();
}

function dibujarAdmin() {
    const tablaProds = document.getElementById('cuerpo-tabla-admin');
    tablaProds.innerHTML = ""; 
    INVENTARIO.forEach(p => {
        tablaProds.innerHTML += `
            <tr>
                <td><img src="imagenes/${p.img}" class="img-mini" onerror="this.src='https://via.placeholder.com/50'"></td>
                <td>${p.nombre}</td>
                <td>Bs. ${p.precio}</td>
                <td><button onclick="borrarProducto(${p.id})" style="color:red; cursor:pointer; background:none; border:none; font-weight:bold;">QUITAR</button></td>
            </tr>`;
    });

    const tablaResenas = document.getElementById('cuerpo-tabla-resenas');
    if(tablaResenas) {
        tablaResenas.innerHTML = "";
        COMENTARIOS.forEach(c => {
            tablaResenas.innerHTML += `
                <tr>
                    <td><b>${c.autor}</b></td>
                    <td>"${c.texto}"</td>
                    <td><button onclick="borrarComentario(${c.id})" style="color:white; background:red; border:none; padding:5px; border-radius:4px; cursor:pointer;">Borrar</button></td>
                </tr>`;
        });
    }
}

function borrarComentario(id) {
    if(confirm("¿Quieres borrar este comentario?")) {
        COMENTARIOS = COMENTARIOS.filter(c => c.id !== id);
        dibujarAdmin();
    }
}

document.getElementById('form-nuevo-producto').onsubmit = (e) => {
    e.preventDefault();
    const nuevo = {
        id: Date.now(),
        nombre: document.getElementById('nombre-nuevo').value,
        precio: parseInt(document.getElementById('precio-nuevo').value),
        img: document.getElementById('foto-nueva').value
    };
    INVENTARIO.push(nuevo);
    dibujarAdmin();
    e.target.reset();
    alert("¡Listo! Producto guardado.");
};

function borrarProducto(id) {
    if (confirm("¿Seguro que lo quieres eliminar?")) {
        INVENTARIO = INVENTARIO.filter(p => p.id !== id);
        dibujarAdmin();
    }
}

function dibujarCaja() {
    const rejilla = document.getElementById('productos-cajero');
    rejilla.innerHTML = "";
    INVENTARIO.forEach(p => {
        rejilla.innerHTML += `
            <div class="producto-card" onclick="meterACaja(${p.id})" style="cursor:pointer;">
                <img src="imagenes/${p.img}" style="height:60px; object-fit:cover;">
                <p style="font-size:0.75rem; font-weight:bold;">${p.nombre}</p>
            </div>`;
    });
}

function meterACaja(id) {
    const p = INVENTARIO.find(x => x.id === id);
    listaCajaActual.push(p);
    actualizarTicket();
}

function actualizarTicket() {
    const listaHtml = document.getElementById('items-factura');
    listaHtml.innerHTML = "";
    let cuentaTotal = 0;
    
    listaCajaActual.forEach(prod => {
        cuentaTotal += prod.precio;
        listaHtml.innerHTML += `
            <div style="display:flex; justify-content:space-between; font-family:monospace; font-size:0.8rem;">
                <span>1x ${prod.nombre.slice(0,15)}</span><span>${prod.precio}</span>
            </div>`;
    });
    document.getElementById('monto-total').innerText = cuentaTotal;
}

function cobrarVenta() {
    if (listaCajaActual.length === 0) return alert("¡Caja vacía!");
    alert("Venta procesada. ¡Siguiente!");
    listaCajaActual = []; 
    actualizarTicket();
}

function limpiarCaja() {
    listaCajaActual = [];
    actualizarTicket();
}

function dibujarCatalogo() {
    const contenedor = document.getElementById('lista-catalogo');
    contenedor.innerHTML = "";
    INVENTARIO.forEach(p => {
        contenedor.innerHTML += `
            <div class="producto-card" id="card-${p.id}">
                <img src="imagenes/${p.img}" onerror="this.src='https://via.placeholder.com/150'">
                <h4>${p.nombre}</h4><p>Bs. ${p.precio}</p>
                <button onclick="alCarrito(${p.id}, 'card-${p.id}')" class="btn-principal">Pedir</button>
            </div>`;
    });
    dibujarBarraPuntos();
    dibujarHistorial();
}

function alCarrito(id, idElemento) {
    const prod = INVENTARIO.find(x => x.id === id);
    carrito.push(prod);
    document.getElementById('cuenta-carrito').innerText = carrito.length;
    document.getElementById(idElemento).classList.add('flash-verde');
    setTimeout(() => document.getElementById(idElemento).classList.remove('flash-verde'), 600);
}

function verCarrito() {
    if (carrito.length === 0) return alert("El carrito está pelao, añade algo");
    let contenido = `<h3>🛒 Mi Compra</h3><hr>`;
    let sumaPlata = 0;
    carrito.forEach(prod => {
        sumaPlata += prod.precio;
        contenido += `<p>${prod.nombre} - Bs. ${prod.precio}</p>`;
    });
    contenido += `<hr><h4>Total: Bs. ${sumaPlata}</h4>`;
    contenido += `<button onclick="pagarPedido()" class="btn-principal">CONFIRMAR PAGO</button>`;
    lanzarModal(contenido);
}

function pagarPedido() {
    let totalPagado = 0;
    carrito.forEach(p => totalPagado += p.precio);
    
    misCompras.unshift({ 
        ticket: "UCV-" + Math.floor(Math.random() * 999), 
        monto: totalPagado, 
        hora: new Date().toLocaleString(), 
        articulos: [...carrito] 
    });
    
    carrito = [];
    document.getElementById('cuenta-carrito').innerText = "0";
    dibujarHistorial();
    cerrarVentana();
    alert("¡Pago listo! Retira en barra.");
}

function dibujarHistorial() {
    const historialHtml = document.getElementById('lista-historial');
    historialHtml.innerHTML = "";
    misCompras.forEach((compra, index) => {
        historialHtml.innerHTML += `
            <div class="ticket-item" onclick="detalleCompra(${index})" style="cursor:pointer; border-bottom:1px solid #eee; padding:5px;">
                <b>${compra.ticket}</b> - Bs. ${compra.monto} <small>(${compra.hora})</small>
            </div>`;
    });
}

function detalleCompra(n) {
    const datos = misCompras[n];
    let html = `<h3>Ticket ${datos.ticket}</h3><hr>`;
    datos.articulos.forEach(art => html += `<p>${art.nombre} - Bs. ${art.precio}</p>`);
    html += `<hr><b>Total: Bs. ${datos.monto}</b>`;
    lanzarModal(html);
}

function lanzarModal(texto) { 
    document.getElementById('cuerpo-modal').innerHTML = texto; 
    document.getElementById('ventana-modal').style.display = 'flex'; 
}

function cerrarVentana() { 
    document.getElementById('ventana-modal').style.display = 'none'; 
}

function salir() { 
    location.reload(); 
}

function dibujarBarraPuntos() {
    document.getElementById('puntos-barra').style.width = "75%"; 
    document.getElementById('puntos-texto').innerText = "150 / 200 Puntos";
}