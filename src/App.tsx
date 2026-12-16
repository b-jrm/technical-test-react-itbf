import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Hoteles from './pages/Manage/Hoteles';

export default function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/hoteles" element={<Hoteles />} />

            </Routes>

        </BrowserRouter>
    );

}