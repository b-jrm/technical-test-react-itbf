import api from '../api/axios';

export interface LoginData {
    email: string;
    password: string;
}

export const authService = {

    async login(data: LoginData) {

        try {
            const response = await api.post('/auth/login', data);

            // console.log("response", response.json());
            // if (response.errors) {
            //     return errors.join();
            // }

            console.log('login.response:', response);
            
            if (response.data.token) {
                localStorage.setItem('auth_token', response.data.token);
            }

            return response.data;
        }catch(error: any){
            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Errores:", error.response.data);

                throw error.response.data.errors ?? error.response.data.message;
            }

            throw error;
        }
        
    },

    async logout() {

        try {
            await api.post('/auth/logout');
        } finally {
            localStorage.removeItem('auth_token');
        }

    },

    async me() {
        const response = await api.get('/user');
        return response.data;
    }

};