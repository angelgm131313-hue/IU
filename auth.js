// =============================================
// auth.js – Sistema de login, registro y protección
// =============================================

const API_URL = 'api/';

// Actualiza el header en TODAS las páginas
function updateAuthButtons() {
    const container = document.getElementById('auth-buttons');
    if (!container) return;

    const token = localStorage.getItem('tuluz_token');
    const user = JSON.parse(localStorage.getItem('tuluz_user') || 'null');

    if (token && user) {
        container.innerHTML = `
            <a href="perfil.html" class="btn">Mi Perfil</a>
            <a href="#" onclick="logout()" class="btn btn-logout">Cerrar sesión</a>
        `;
    } else {
        container.innerHTML = `
            <a href="login.html" class="btn btn-login">Iniciar sesión</a>
            <a href="registro.html" class="btn btn-register">Registrarse</a>
        `;
    }
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('tuluz_token');
    localStorage.removeItem('tuluz_user');
    alert('Has cerrado sesión correctamente');
    window.location.href = 'index.html';
}

// Proteger páginas privadas
function protectPage() {
    const protectedPages = ['dashboard.html', 'calculadora.html', 'perfil.html'];
    const currentPage = window.location.pathname.split('/').pop();

    if (protectedPages.includes(currentPage)) {
        if (!localStorage.getItem('tuluz_token')) {
            alert('Debes iniciar sesión para acceder a esta página');
            window.location.href = 'login.html';
            return false;
        }
    }
    return true;
}

// Ejecutar al cargar cualquier página
document.addEventListener('DOMContentLoaded', () => {
    updateAuthButtons();
    protectPage();
});

// Exportar para usar en login/registro (si usas modules, si no, ignora)
window.logout = logout;