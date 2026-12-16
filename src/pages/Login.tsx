import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

interface LoginData {
    email: string,
    password: string,
}

export default function Login() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const [form, setForm] = useState<LoginData>({
        email: "",
        password: "",
    });

    const handleChange = (e: any) => {
        // console.log("handleChange.e", e);
        setForm({
        ...form,
        [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        setLoading(true);
        setError('');

        try {

            const response = await authService.login({
                email: form.email,
                password: form.password
            });

            console.log('Usuario autenticado:', response);

            navigate('/manage');

        } catch (err: any) {

            if (err.response?.status === 401) {
                setError('Credenciales incorrectas');
            } else {
                setError(
                    err.response?.data?.message ||
                    'No fue posible conectar con el servidor'
                );
            }

        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[100%] h-screen">

            <section className="p-10 flex flex-column justify-center bg-[url('src/assets/hero.jpe')] bg-cover bg-no-repeat md:none">
               
            </section>

            
            <section className='flex justify-center items-center'>
                
                <form onSubmit={handleSubmit} className="relative p-10 bg-transparent mb:bg-white rounded-md space-y-5 overflow-hidden">

                    { loading && (
                        <div className="absolute w-full h-full flex justify-between items-center text-sm bg-gray-300 bg-opacity-50">
                            <p>Loading ...</p>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="correo@ejemplo.com"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                        Contraseña
                        </label>

                        <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Ingresa tu contraseña"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    { error.length > 0 && (
                        <div className="flex justify-between items-center text-sm">
                            {error}
                        </div>
                    )}

                    {/* <div className="flex justify-between items-center text-sm">
                        <label className="flex items-center gap-2 text-gray-600">
                        <input type="checkbox" className="accent-blue-600" />
                        Recordarme
                        </label>

                        <a href="/forgot-password" className="text-blue-600 hover:underline">
                        ¿Olvidaste tu contraseña?
                        </a>
                    </div> */}

                    <button
                        type="submit"
                        className="w-full bg-[#4ADEE8] hover:bg-[#40C6CF] cursor-pointer text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                        Iniciar sesión
                    </button>

                </form>
            </section>

        </div>
    );
}