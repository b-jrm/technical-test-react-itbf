import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

import hero_back from "../assets/hero_back.png";
import hero_login from "../assets/hero_login.png";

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

        setError('');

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

            if (response.data.token) {
                localStorage.setItem('auth_token', response.data.token);
            }

            navigate('/manage');

        } catch (err: any) {

            if (err.response?.status === 401) {
                setError('Credenciales incorrectas');
            } else {
                setError(
                    err.response?.data?.message ||
                    'Credenciales incorrectas' // No fue posible conectar con el servidor'
                );
            }

        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[100%] h-screen">

            <section className={`p-10 none md:flex`}>
                <img src={hero_back} alt="Hero" className='mx-auto w-full h-auto min-h-screen'/>
                {/* <div className='grid grid-cols-1 text-green-600 bg-black/70 p-5 rounded-md'>
                    <h1 className='font-bold text-[15px]'>Technical Test ITBF</h1>
                    <p className='flex flex-row gap-5 text-[12px]'>
                        <code>Desarrollador Full-Stack</code>
                        <code>Repository Front React: <br/><a target='_blank' href="https://github.com/b-jrm/technical-test-react-itbf">github.com/b-jrm/technical-test-react-itbf</a></code>
                        <code>Repository Back Laravel: <br/><a target='_blank' href="https://github.com/b-jrm/technical-test-laravel-itbf">github.com/b-jrm/technical-test-laravel-itbf</a></code>
                    </p>
                </div> */}
            </section>

            
            <section className='flex justify-center items-center'>
                
                 { loading && (
                    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center gap-3">
                            <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>

                            <span className="text-gray-700 font-medium">
                                Procesando...
                            </span>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="border border-gray-300 p-5 md:p-20 bg-transparent mb:bg-white rounded-md space-y-5 m-10">

                    <img src={hero_login} alt="Logo" className='mx-auto w-[150px]'/>
                   <h1 className='font-bold text-center'>Iniciar Sesion</h1>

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
                        <div className="flex justify-between items-center text-sm p-2 rounded text-red-700">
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