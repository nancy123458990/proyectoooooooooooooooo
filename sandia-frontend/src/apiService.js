import axios from 'axios';

// 1. Leemos la URL base del archivo .env
const API_BASE_URL = import.meta.env.VITE_API_URL;

// 2. Creamos una instancia de Axios para las rutas protegidas (/api/...)
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

// 3. --- INTERCEPTOR DE AXIOS ---
// Esto se ejecuta ANTES de cada petición hecha con 'apiClient'
apiClient.interceptors.request.use(
  (config) => {
    // Obtenemos el token de localStorage
    const token = localStorage.getItem('accessToken');
    if (token) {
      // Si el token existe, lo añadimos al encabezado 'Authorization'
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Manejo de errores de la petición
    return Promise.reject(error);
  }
);

// --- 4. NUEVA FUNCIÓN DE LOGIN ---
// Esta usa 'axios' normal porque la ruta /api/token/ no está dentro de /api/
export const login = (data) => axios.post(`${API_BASE_URL}/api/token/`, data);


// --- 5. ACTUALIZAMOS TUS FUNCIONES ANTIGUAS ---
// Ahora todas usan 'apiClient' en lugar de 'axios' y rutas relativas

export const getServicios = () => apiClient.get('/servicios/');
export const getServicio = (id) => apiClient.get(`/servicios/${id}/`);
export const createServicio = (data) => apiClient.post('/servicios/', data);
export const updateServicio = (id, data) => apiClient.put(`/servicios/${id}/`, data);
export const deleteServicio = (id) => apiClient.delete(`/servicios/${id}/`);

export const getUsuarios = () => apiClient.get('/usuarios/');
export const getUsuario = (id) => apiClient.get(`/usuarios/${id}/`);
export const createUsuario = (data) => apiClient.post('/usuarios/', data);
export const updateUsuario = (id, data) => apiClient.put(`/usuarios/${id}/`, data);
export const deleteUsuario = (id) => apiClient.delete(`/usuarios/${id}/`);

export const getCategorias = () => apiClient.get('/categorias/');
export const getCategoria = (id) => apiClient.get(`/categorias/${id}/`);
export const createCategoria = (data) => apiClient.post('/categorias/', data);
export const updateCategoria = (id, data) => apiClient.put(`/categorias/${id}/`, data);
export const deleteCategoria = (id) => apiClient.delete(`/categorias/${id}/`);

export const getPromociones = () => apiClient.get('/promociones/');
export const getPromocion = (id) => apiClient.get(`/promociones/${id}/`);
export const createPromocion = (data) => apiClient.post('/promociones/', data);
export const updatePromocion = (id, data) => apiClient.put(`/promociones/${id}/`, data);
export const deletePromocion = (id) => apiClient.delete(`/promociones/${id}/`);

export const getHorarios = () => apiClient.get('/horarios/');
export const getHorario = (id) => apiClient.get(`/horarios/${id}/`);
export const createHorario = (data) => apiClient.post('/horarios/', data);
export const updateHorario = (id, data) => apiClient.put(`/horarios/${id}/`, data);
export const deleteHorario = (id) => apiClient.delete(`/horarios/${id}/`);

export const getCombos = () => apiClient.get('/combos/');
export const getCombo = (id) => apiClient.get(`/combos/${id}/`);
export const createCombo = (data) => apiClient.post('/combos/', data);
export const updateCombo = (id, data) => apiClient.put(`/combos/${id}/`, data);
export const deleteCombo = (id) => apiClient.delete(`/combos/${id}/`);

export const getReservas = () => apiClient.get('/reservas/');
export const getReserva = (id) => apiClient.get(`/reservas/${id}/`);
export const createReserva = (data) => apiClient.post('/reservas/', data);
export const updateReserva = (id, data) => apiClient.put(`/reservas/${id}/`, data);
export const deleteReserva = (id) => apiClient.delete(`/reservas/${id}/`);

export const getPagos = () => apiClient.get('/pagos/');
export const getPago = (id) => apiClient.get(`/pagos/${id}/`);
export const createPago = (data) => apiClient.post('/pagos/', data);
export const updatePago = (id, data) => apiClient.put(`/pagos/${id}/`, data);
export const deletePago = (id) => apiClient.delete(`/pagos/${id}/`);

export const getCancelaciones = () => apiClient.get('/cancelaciones/');
export const getCancelacion = (id) => apiClient.get(`/cancelaciones/${id}/`);
export const createCancelacion = (data) => apiClient.post('/cancelaciones/', data);
export const updateCancelacion = (id, data) => apiClient.put(`/cancelaciones/${id}/`, data);
export const deleteCancelacion = (id) => apiClient.delete(`/cancelaciones/${id}/`);