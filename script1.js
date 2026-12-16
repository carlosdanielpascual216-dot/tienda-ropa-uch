$(document).ready(function () {
    // 1. Base de datos de prendas (se muestran únicamente en la vista Catálogo)
    const productos = [
        {
            id: 1,
            nombre: "Blazer Estructurado Carbón",
            precio: 189.90,
            genero: "hombre",
            edad: "adultos",
            uso: "formal",
            descripcion: "Blazer entallado en tono gris carbón con forro satinado interior, solapa clásica y acabado resistente a las arrugas.",
            imagen: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            nombre: "Casaca Bomber Urbana",
            precio: 149.00,
            genero: "hombre",
            edad: "jovenes",
            uso: "casual",
            descripcion: "Casaca bomber impermeable ligera con cierres metálicos reforzados y puños elásticos acanalados.",
            imagen: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            nombre: "Conjunto Training Dry-Fit",
            precio: 119.50,
            genero: "hombre",
            edad: "adultos",
            uso: "deportivo",
            descripcion: "Polo y jogger deportivo confeccionados en microfibra transpirable de secado rápido para entrenamiento intenso.",
            imagen: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            nombre: "Abrigo Minimalista Ejecutivo",
            precio: 210.00,
            genero: "mujer",
            edad: "adultos",
            uso: "formal",
            descripcion: "Abrigo largo de corte limpio con caída elegante, ideal para combinar con tenidas de oficina o eventos.",
            imagen: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            nombre: "Polera Oversize Street",
            precio: 89.90,
            genero: "mujer",
            edad: "jovenes",
            uso: "casual",
            descripcion: "Polera de algodón franela pesada con corte relajado, capucha doble y bolsillo canguro.",
            imagen: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 6,
            nombre: "Conjunto Urbano Kids",
            precio: 79.00,
            genero: "unisex",
            edad: "ninos",
            uso: "casual",
            descripcion: "Conjunto cómodo y resistente de algodón hipoalergénico pensado para el uso diario de niños.",
            imagen: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 7,
            nombre: "Buzo Deportivo Junior",
            precio: 85.00,
            genero: "unisex",
            edad: "ninos",
            uso: "deportivo",
            descripcion: "Buzo completo con cintura ajustable y tejido flexible ideal para actividades escolares y deporte.",
            imagen: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 8,
            nombre: "Camisa Oxford Slim Fit",
            precio: 99.00,
            genero: "hombre",
            edad: "jovenes",
            uso: "formal",
            descripcion: "Camisa Oxford de algodón peinado con cuello abotonado y ajuste moderno al cuerpo.",
            imagen: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
        }
    ];

    let carrito = [];
    let productoSeleccionadoModal = null;

    // 2. Navegación por vistas (Inicio, Catálogo, Colecciones, Ubicación)
    function cambiarVista(idVista) {
        $(".vista-seccion").hide();
        $("#" + idVista).fadeIn(350);

        $(".navbar-nav .nav-link").removeClass("active");
        $(`.navbar-nav .nav-link[data-vista="${idVista}"]`).addClass("active");

        if ($(".navbar-collapse").hasClass("show")) {
            $(".navbar-toggler").click();
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    $(document).on("click", ".nav-vista", function (e) {
        e.preventDefault();
        const vistaDestino = $(this).data("vista");
        if (vistaDestino) {
            cambiarVista(vistaDestino);
        }
    });

    // Ir desde Colecciones directo al Catálogo filtrado por uso
    $(".btn-ir-coleccion").on("click", function () {
        const uso = $(this).data("uso");
        $("#filtroGenero").val("todos");
        $("#filtroEdad").val("todos");
        $("#buscadorTexto").val("");
        $("#filtroUso").val(uso);
        filtrarCatalogo();
        cambiarVista("vista-catalogo");
    });

    // 3. Renderizar productos dentro de Catálogo
    function renderizarProductos(lista) {
        const $contenedor = $("#contenedorProductos");
        $contenedor.empty();
        $("#contadorResultados").text(`${lista.length} producto(s) encontrado(s)`);

        if (lista.length === 0) {
            $("#mensajeSinResultados").removeClass("d-none");
            return;
        } else {
            $("#mensajeSinResultados").addClass("d-none");
        }

        lista.forEach((prod) => {
            const cardHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3 item-producto" style="display: none;">
                    <div class="card product-card h-100">
                        <div class="overflow-hidden position-relative">
                            <img src="${prod.imagen}" class="card-img-top product-img" alt="${prod.nombre}">
                            <button class="btn btn-dark btn-sm position-absolute top-0 end-0 m-2 border border-secondary btn-ver-detalle" data-id="${prod.id}" title="Ver detalle y tallas">
                                <i class="bi bi-eye text-accent"></i>
                            </button>
                        </div>
                        <div class="card-body d-flex flex-column">
                            <div class="mb-2 d-flex flex-wrap gap-1">
                                <span class="badge badge-tag">${prod.genero}</span>
                                <span class="badge badge-tag">${prod.edad}</span>
                                <span class="badge bg-secondary">${prod.uso}</span>
                            </div>
                            <h6 class="card-title fw-bold mb-1">${prod.nombre}</h6>
                            <p class="text-accent fw-bold fs-5 mb-3">S/ ${prod.precio.toFixed(2)}</p>
                            <div class="d-grid gap-2 mt-auto">
                                <button class="btn btn-outline-accent btn-sm btn-ver-detalle" data-id="${prod.id}">
                                    <i class="bi bi-rulers"></i> Elegir Talla
                                </button>
                                <button class="btn btn-accent btn-sm btn-agregar" data-id="${prod.id}">
                                    <i class="bi bi-cart-plus"></i> Agregar (Talla M)
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            $contenedor.append(cardHTML);
        });

        $(".item-producto").fadeIn(350);
    }

    // 4. Filtrado dinámico + Buscador + Orden por precio
    function filtrarCatalogo() {
        const texto = $("#buscadorTexto").val().toLowerCase().trim();
        const genero = $("#filtroGenero").val();
        const edad = $("#filtroEdad").val();
        const uso = $("#filtroUso").val();
        const orden = $("#ordenPrecio").val();

        let filtrados = productos.filter((p) => {
            const cumpleTexto = p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto);
            const cumpleGenero = genero === "todos" || p.genero === genero;
            const cumpleEdad = edad === "todos" || p.edad === edad;
            const cumpleUso = uso === "todos" || p.uso === uso;
            return cumpleTexto && cumpleGenero && cumpleEdad && cumpleUso;
        });

        if (orden === "menor") {
            filtrados.sort((a, b) => a.precio - b.precio);
        } else if (orden === "mayor") {
            filtrados.sort((a, b) => b.precio - a.precio);
        }

        renderizarProductos(filtrados);
    }

    $("#buscadorTexto").on("keyup", filtrarCatalogo);
    $("#filtroGenero, #filtroEdad, #filtroUso, #ordenPrecio").on("change", filtrarCatalogo);

    $("#btnLimpiarFiltros").on("click", function () {
        $("#buscadorTexto").val("");
        $("#filtroGenero").val("todos");
        $("#filtroEdad").val("todos");
        $("#filtroUso").val("todos");
        $("#ordenPrecio").val("defecto");
        renderizarProductos(productos);
    });

    // 5. Modal de Detalle y Selección de Talla
    $(document).on("click", ".btn-ver-detalle", function () {
        const id = parseInt($(this).data("id"));
        productoSeleccionadoModal = productos.find((p) => p.id === id);

        if (productoSeleccionadoModal) {
            $("#detalleImagen").attr("src", productoSeleccionadoModal.imagen);
            $("#detalleNombre").text(productoSeleccionadoModal.nombre);
            $("#detallePrecio").text(`S/ ${productoSeleccionadoModal.precio.toFixed(2)}`);
            $("#detalleDescripcion").text(productoSeleccionadoModal.descripcion);
            $("#detalleBadges").html(`
                <span class="badge badge-tag">${productoSeleccionadoModal.genero}</span>
                <span class="badge badge-tag">${productoSeleccionadoModal.edad}</span>
                <span class="badge bg-secondary">${productoSeleccionadoModal.uso}</span>
            `);
            $("#tallaM").prop("checked", true);
            $("#modalDetalleProducto").modal("show");
        }
    });

    $("#btnAgregarDesdeModal").on("click", function () {
        if (!productoSeleccionadoModal) return;
        const tallaElegida = $("input[name='tallaRadio']:checked").val() || "M";
        carrito.push({
            ...productoSeleccionadoModal,
            talla: tallaElegida
        });
        actualizarCarrito();
        $("#modalDetalleProducto").modal("hide");
    });

    // 6. Inicio de sesión (usuario: admin / clave: 123456)
    $("#formLogin").on("submit", function (e) {
        e.preventDefault();
        const usuario = $("#usuarioInput").val().trim();
        const clave = $("#claveInput").val().trim();

        if (usuario === "admin" && clave === "123456") {
            $("#alertaLogin").addClass("d-none");
            $("#modalLogin").modal("hide");
            $("#btnAbrirLogin").addClass("d-none");
            $("#btnCerrarSesion").removeClass("d-none");
            $("#saludoUsuario").text("Hola, " + usuario).removeClass("d-none");
        } else {
            $("#alertaLogin").removeClass("d-none");
        }
    });

    $("#btnCerrarSesion").on("click", function () {
        $("#btnCerrarSesion").addClass("d-none");
        $("#saludoUsuario").addClass("d-none").text("");
        $("#btnAbrirLogin").removeClass("d-none");
    });

    // 7. Efecto slideToggle en tarjetas de colecciones
    $(".btn-detalle-coleccion").on("click", function () {
        $(this).siblings(".detalle-oculto").slideToggle(300);
    });

    // 8. Carrito de Compras
    $(document).on("click", ".btn-agregar", function () {
        const id = parseInt($(this).data("id"));
        const producto = productos.find((p) => p.id === id);
        carrito.push({ ...producto, talla: "M" });
        actualizarCarrito();

        const $btn = $(this);
        $btn.html('<i class="bi bi-check2"></i> Agregado').removeClass("btn-accent").addClass("btn-success");
        setTimeout(() => {
            $btn.html('<i class="bi bi-cart-plus"></i> Agregar (Talla M)').removeClass("btn-success").addClass("btn-accent");
        }, 800);
    });

    function actualizarCarrito() {
        $("#contadorCarrito").text(carrito.length);
        const $lista = $("#listaCarrito");
        $lista.empty();
        let total = 0;

        carrito.forEach((item, index) => {
            total += item.precio;
            $lista.append(`
                <li class="list-group-item bg-transparent text-light border-secondary d-flex justify-content-between align-items-center">
                    <div>
                        <div class="fw-bold small">${item.nombre} <span class="badge bg-secondary ms-1">Talla ${item.talla}</span></div>
                        <span class="text-accent small">S/ ${item.precio.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-sm btn-outline-danger btn-eliminar-item" data-index="${index}">
                        <i class="bi bi-trash"></i>
                    </button>
                </li>
            `);
        });

        $("#totalCarrito").text("S/ " + total.toFixed(2));
    }

    $(document).on("click", ".btn-eliminar-item", function () {
        const index = $(this).data("index");
        carrito.splice(index, 1);
        actualizarCarrito();
    });

    $("#btnFinalizarCompra").on("click", function () {
        if (carrito.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }
        const resumen = carrito.map((p) => `- ${p.nombre} [Talla ${p.talla}] (S/ ${p.precio.toFixed(2)})`).join("%0A");
        const total = $("#totalCarrito").text();
        const url = `https://wa.me/51999888777?text=Hola,%20deseo%20realizar%20el%20siguiente%20pedido:%0A${resumen}%0A*Total:%20${total}*`;
        window.open(url, "_blank");
    });

    // Renderiza el catálogo en memoria para cuando el usuario abra esa vista
    renderizarProductos(productos);
});