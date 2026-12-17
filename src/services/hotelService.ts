import api from '../api/axios';

interface Hotel {
    hotel_id: number;
    razon_social: string;
    correo_electronico: string;
    telefono: string;
    direccion_fiscal: string;
    capacidad_maxima: number;
    pais_id: number;
    ciudad_id: number;
    responsabilidad_fiscal_id?: number | null;
    ciiu_id?: number | null;
    regimen_tributario_id?: number | null;
    registro_nacional_turismo?: string | null;
    activo: boolean;
}

interface HotelData {
    razon_social: string;
    correo_electronico: string;
    telefono: string;
    direccion_fiscal: string;
    capacidad_maxima: number;
}

interface HabitacionData {
    habitacion_id: number;
    tipo_id: number;
    acomodacion_id: number;
    cantidad: number;
}

export const hotelService = {

    // Consultas de hoteles
    async getAll(): Promise<Hotel[]> {
        const response = await api.get('/hoteles');
        return response.data.data ?? response.data;
    },

    async getById(id: number): Promise<Hotel> {
        const response = await api.get(`/hoteles/${id}`);
        return response.data.data ?? response.data;
    },

    async create(data: HotelData) {
        const response = await api.post('/hotel', data);
        return response.data;
    },

    async update(id: number, data: HotelData) {
        const response = await api.put(`/hoteles/${id}`, data);
        return response.data;
    },

    async delete(id: number) {
        const response = await api.delete(`/hoteles/${id}`);
        return response.data;
    },

    // Otras consultas

    async getPaises() {
        const response = await api.get('/paises');
        return response.data.data ?? response.data;
    },

    async getCiudades(pais_id: number) {
        const response = await api.get(`/ciudades/${pais_id}`);
        return response.data.data ?? response.data;
    },

    async getResponsabilidadesFiscales() {
        const response = await api.get('/responsabilidades_fiscales');
        return response.data.data ?? response.data;
    },

    async getActividadesEconomicas() {
        const response = await api.get('/actividades_economicas');
        return response.data.data ?? response.data;
    },

    async getRegimenesTributarios() {
        const response = await api.get(`/regimenes_tributarios`);
        return response.data.data ?? response.data;
    },

    async getTipos() {
        const response = await api.get('/tipos');
        return response.data.data ?? response.data;
    },

    async getAcomodaciones() {
        const response = await api.get(`/acomodaciones`);
        return response.data.data ?? response.data;
    },

    async getAcomodacionesPorTipo(tipo_id: number) {
        const response = await api.get(`/acomodaciones_por_tipo/${tipo_id}`);
        return response.data.data ?? response.data;
    },

    async getHabitaciones(hotel_id: number) {
        const response = await api.get(`/habitaciones/${hotel_id}`);
        return response.data.data ?? response.data;
    },

    async guardarHabitacion(hotel_id: number, data: HabitacionData) {
        const response = await api.post(`/habitacion/${hotel_id}`, data);
        return response.data.data ?? response.data;
    },

    async actualizarHabitacion(habitacion_id: number, data: HabitacionData) {
        const response = await api.post(`/habitacion/procesar/${habitacion_id}`, data);
        return response.data.data ?? response.data;
    },

};