// ==========================================================================
// DEEP PROJECT — Catálogo, Carrito & Interactividad
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Preloader (máximo 2.5s) ---
    const preloader = document.getElementById('preloader');
    const timerFallback = setTimeout(ocultarPreloader, 2500);

    window.addEventListener('load', () => {
        clearTimeout(timerFallback);
        setTimeout(ocultarPreloader, 1200);
    });

    function ocultarPreloader() {
        if (!preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
            document.body.classList.remove('loading');
            iniciarReveal();
        }
    }

    // =========================================
    // CATÁLOGO DE PRODUCTOS
    // =========================================
    const PRODUCTOS = [
        { id: 1, nombre: "Conjunto Lino Blanco", categoria: "CONJUNTO", precio: 350000, img: "Screenshot 2026-03-06 164907.png" },
        { id: 2, nombre: "Conjunto Lino Celeste", categoria: "CONJUNTO", precio: 350000, img: "Screenshot 2026-03-06 164912.png" },
        { id: 3, nombre: "Remera Oversize Blanca", categoria: "REMERA", precio: 120000, img: "Screenshot 2026-03-06 164916.png" },
        { id: 4, nombre: "Pantalón Fluido Blanco", categoria: "PANTALÓN", precio: 200000, img: "Screenshot 2026-03-06 164921.png" },
        { id: 5, nombre: "Pantalón + Sandalias", categoria: "CONJUNTO", precio: 330000, img: "Screenshot 2026-03-06 164926.png" },
        { id: 6, nombre: "Set Casual Beige", categoria: "CONJUNTO", precio: 320000, img: "Screenshot 2026-03-06 164932.png" },
        { id: 7, nombre: "Musculosa Negra Print", categoria: "REMERA", precio: 95000, img: "Screenshot 2026-03-06 164943.png" },
        { id: 8, nombre: "Musculosa Print Vista", categoria: "REMERA", precio: 95000, img: "Screenshot 2026-03-06 164949.png" },
        { id: 9, nombre: "Remera Gráfica Urban", categoria: "REMERA", precio: 130000, img: "Screenshot 2026-03-06 164958.png" },
        { id: 10, nombre: "Remera Graphic Atrás", categoria: "REMERA", precio: 130000, img: "Screenshot 2026-03-06 165001.png" },
        { id: 11, nombre: "Short Deportivo Negro", categoria: "SHORT", precio: 110000, img: "Screenshot 2026-03-06 165012.png" },
        { id: 12, nombre: "Short Deportivo Gris", categoria: "SHORT", precio: 110000, img: "Screenshot 2026-03-06 165018.png" },
        { id: 13, nombre: "Jean Recto Clásico", categoria: "JEAN", precio: 240000, img: "Screenshot 2026-03-06 165023.png" },
        { id: 14, nombre: "Jean Oversize Lavado", categoria: "JEAN", precio: 260000, img: "Screenshot 2026-03-06 165028.png" },
        { id: 15, nombre: "Sandalia Minimalista", categoria: "SANDALIA", precio: 150000, img: "Screenshot 2026-03-06 165033.png" },
        { id: 16, nombre: "Remera Bordado Logo", categoria: "REMERA", precio: 140000, img: "Screenshot 2026-03-06 165041.png" },
        { id: 17, nombre: "Remera Rebellion Negra", categoria: "REMERA", precio: 140000, img: "Screenshot 2026-03-06 165047.png" },
        { id: 18, nombre: "Conjunto Urban Negro", categoria: "CONJUNTO", precio: 310000, img: "Screenshot 2026-03-06 165051.png" },
        { id: 19, nombre: "Camisa Premium Negra", categoria: "CAMISA", precio: 190000, img: "Screenshot 2026-03-06 165109.png" },
        { id: 20, nombre: "Set Urbano Completo", categoria: "CONJUNTO", precio: 420000, img: "Screenshot 2026-03-06 165114.png" },
        { id: 21, nombre: "Camisa Oversize Blanca", categoria: "CAMISA", precio: 180000, img: "Screenshot 2026-03-06 165120.png" },
        { id: 22, nombre: "Remera Estampada", categoria: "REMERA", precio: 125000, img: "Screenshot 2026-03-06 165126.png" },
        { id: 23, nombre: "Conjunto Verano Blanco", categoria: "CONJUNTO", precio: 340000, img: "Screenshot 2026-03-06 165132.png" },
        { id: 24, nombre: "Remera Minimalista", categoria: "REMERA", precio: 115000, img: "Screenshot 2026-03-06 165140.png" },
        { id: 25, nombre: "Jean Slim Negro", categoria: "JEAN", precio: 250000, img: "Screenshot 2026-03-06 165147.png" },
        { id: 26, nombre: "Outfit Casual Premium", categoria: "CONJUNTO", precio: 390000, img: "Screenshot 2026-03-06 165155.png" },
        { id: 27, nombre: "Remera Graphic Logo", categoria: "REMERA", precio: 130000, img: "Screenshot 2026-03-06 165202.png" },
        { id: 28, nombre: "Musculosa Premium", categoria: "REMERA", precio: 100000, img: "Screenshot 2026-03-06 165207.png" },
        { id: 29, nombre: "Jean Cargo Wide", categoria: "JEAN", precio: 270000, img: "Screenshot 2026-03-06 165216.png" },
        { id: 30, nombre: "Conjunto Playa", categoria: "CONJUNTO", precio: 300000, img: "Screenshot 2026-03-06 165222.png" },
        { id: 31, nombre: "Outfit Editorial", categoria: "CONJUNTO", precio: 440000, img: "Screenshot 2026-03-06 165230.png" },
        { id: 32, nombre: "Remera Deep Signature", categoria: "REMERA", precio: 145000, img: "Screenshot 2026-03-06 165235.png" },
        { id: 33, nombre: "Look Completo SS26", categoria: "CONJUNTO", precio: 480000, img: "Screenshot 2026-03-06 165241.png" },
    ];

    // =========================================
    // RENDERIZAR GRILLA DE PRODUCTOS
    // =========================================
    const grilla = document.getElementById('archivo-grid');
    if (grilla) {
        grilla.innerHTML = PRODUCTOS.map(p => `
            <div class="prod-card" data-id="${p.id}">
                <div class="prod-imagen">
                    <img src="catalogo/${p.img}" alt="${p.nombre}" loading="lazy">
                    <div class="prod-capa">
                        <button class="btn-agregar-carrito" data-id="${p.id}" aria-label="Agregar al carrito">
                            <i class="fas fa-shopping-bag"></i>
                            AGREGAR AL CARRITO
                        </button>
                    </div>
                </div>
                <div class="prod-info">
                    <span class="prod-categoria">${p.categoria}</span>
                    <h3 class="prod-nombre">${p.nombre}</h3>
                    <p class="prod-precio">Gs. ${p.precio.toLocaleString('es-PY')}</p>
                </div>
            </div>
        `).join('');

        // Listener para los botones de agregar
        grilla.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-agregar-carrito');
            if (!btn) return;
            const id = parseInt(btn.dataset.id);
            const producto = PRODUCTOS.find(p => p.id === id);
            if (producto) agregarAlCarrito(producto, btn);
        });
    }

    // =========================================
    // CARRITO DE COMPRAS
    // =========================================
    let carrito = [];

    const carritoPanel = document.getElementById('carrito-panel');
    const carritoOverlay = document.getElementById('carrito-overlay');
    const carritoItems = document.getElementById('carrito-items');
    const carritoVacio = document.getElementById('carrito-vacio');
    const carritoFooter = document.getElementById('carrito-footer');
    const carritoTotal = document.getElementById('carrito-total-monto');
    const carritoBtn = document.getElementById('carrito-btn');
    const carritoBadge = document.getElementById('carrito-badge');
    const carritoCerrar = document.getElementById('carrito-cerrar');
    const btnEnviarWa = document.getElementById('btn-enviar-wa');

    function abrirCarrito() {
        carritoPanel.classList.add('abierto');
        carritoOverlay.classList.add('activo');
        document.body.style.overflow = 'hidden';
    }

    function cerrarCarrito() {
        carritoPanel.classList.remove('abierto');
        carritoOverlay.classList.remove('activo');
        document.body.style.overflow = '';
    }

    carritoBtn.addEventListener('click', abrirCarrito);
    carritoCerrar.addEventListener('click', cerrarCarrito);
    carritoOverlay.addEventListener('click', cerrarCarrito);

    function agregarAlCarrito(producto, btn) {
        const existente = carrito.find(i => i.id === producto.id);
        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }
        renderCarrito();
        abrirCarrito();

        // Animación de feedback en el botón
        btn.classList.add('agregado');
        btn.innerHTML = '<i class="fas fa-check"></i> ¡AGREGADO!';
        setTimeout(() => {
            btn.classList.remove('agregado');
            btn.innerHTML = '<i class="fas fa-shopping-bag"></i> AGREGAR AL CARRITO';
        }, 1500);
    }

    function eliminarDelCarrito(id) {
        carrito = carrito.filter(i => i.id !== id);
        renderCarrito();
    }

    function cambiarCantidad(id, delta) {
        const item = carrito.find(i => i.id === id);
        if (!item) return;
        item.cantidad += delta;
        if (item.cantidad <= 0) eliminarDelCarrito(id);
        else renderCarrito();
    }

    function renderCarrito() {
        // Actualizar badge
        const totalItems = carrito.reduce((s, i) => s + i.cantidad, 0);
        carritoBadge.textContent = totalItems;
        carritoBadge.classList.toggle('tiene-items', totalItems > 0);

        if (carrito.length === 0) {
            carritoVacio.style.display = 'flex';
            carritoFooter.style.display = 'none';
            carritoItems.querySelectorAll('.carrito-item').forEach(el => el.remove());
            return;
        }

        carritoVacio.style.display = 'none';
        carritoFooter.style.display = 'block';

        // Renderizar items
        carritoItems.querySelectorAll('.carrito-item').forEach(el => el.remove());
        let html = '';
        carrito.forEach(item => {
            html += `
                <div class="carrito-item" data-id="${item.id}">
                    <img src="catalogo/${item.img}" alt="${item.nombre}" class="carrito-item-img">
                    <div class="carrito-item-info">
                        <span class="carrito-item-cat">${item.categoria}</span>
                        <p class="carrito-item-nombre">${item.nombre}</p>
                        <p class="carrito-item-precio">Gs. ${item.precio.toLocaleString('es-PY')}</p>
                        <div class="carrito-qty">
                            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
                            <span>${item.cantidad}</span>
                            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
                        </div>
                    </div>
                    <button class="carrito-eliminar" data-id="${item.id}" aria-label="Eliminar">&#x2715;</button>
                </div>
            `;
        });

        carritoItems.insertAdjacentHTML('beforeend', html);

        // Delegación de eventos en los items
        carritoItems.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                cambiarCantidad(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
            });
        });
        carritoItems.querySelectorAll('.carrito-eliminar').forEach(btn => {
            btn.addEventListener('click', () => {
                eliminarDelCarrito(parseInt(btn.dataset.id));
            });
        });

        // Total
        const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
        carritoTotal.textContent = `Gs. ${total.toLocaleString('es-PY')}`;
    }

    // Enviar pedido a WhatsApp
    btnEnviarWa.addEventListener('click', () => {
        if (carrito.length === 0) return;

        let msg = '¡Hola! Quiero hacer el siguiente pedido:\n\n';
        carrito.forEach(item => {
            msg += `• ${item.nombre} (x${item.cantidad}) — Gs. ${(item.precio * item.cantidad).toLocaleString('es-PY')}\n`;
        });
        const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
        msg += `\n*TOTAL ESTIMADO: Gs. ${total.toLocaleString('es-PY')}*`;
        msg += '\n\n¿Cómo puedo continuar con la compra?';

        const waUrl = `https://wa.me/595984828027?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
    });

    // =========================================
    // REVEAL AL HACER SCROLL
    // =========================================
    function iniciarReveal() {
        const elementos = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale, .prod-card');
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.07, rootMargin: '0px 0px -50px 0px' });

        elementos.forEach(el => observer.observe(el));
    }

    setTimeout(() => {
        document.querySelectorAll('#inicio .reveal-up, #inicio .reveal-fade').forEach(el => {
            el.classList.add('is-revealed');
        });
    }, 1400);

    // =========================================
    // NAVBAR SCROLL
    // =========================================
    const navbar = document.getElementById('navbar');
    let ultimoScroll = 0;

    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;

        const heroImg = document.getElementById('hero-parallax');
        if (heroImg && scroll < window.innerHeight) {
            heroImg.style.transform = `scale(1.08) translateY(${scroll * 0.22}px)`;
        }

        navbar.classList.toggle('con-fondo', scroll > 80);

        if (scroll > ultimoScroll && scroll > 150) navbar.classList.add('oculto');
        else navbar.classList.remove('oculto');

        ultimoScroll = scroll;
    });

    // =========================================
    // MENÚ MÓVIL
    // =========================================
    const menuBtn = document.getElementById('menu-btn');
    const menuMovil = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
        const abierto = menuMovil.classList.toggle('activo');
        menuBtn.classList.toggle('activo');
        document.body.style.overflow = abierto ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-item').forEach(link => {
        link.addEventListener('click', () => {
            menuMovil.classList.remove('activo');
            menuBtn.classList.remove('activo');
            document.body.style.overflow = '';
        });
    });

});
