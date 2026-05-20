import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// Import icons (pastikan sudah install react-icons)
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { ImSpinner2 } from "react-icons/im";

export default function Login() {
    // 1. Definisi Hooks & States
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [dataForm, setDataForm] = useState({
        email: "",
        password: "",
    });

    // 2. Handle perubahan input form
    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setDataForm({
            ...dataForm,
            [name]: value,
        });
    };

    // 3. Handle proses pengiriman data (Submit)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(""); // Reset error saat mulai proses baru

        axios
            .post("https://dummyjson.com/user/login", {
                username: dataForm.email, // API DummyJSON menggunakan username
                password: dataForm.password,
            })
            .then((response) => {
                // Jika login sukses, arahkan ke Dashboard
                navigate("/");
            })
            .catch((err) => {
                // Ambil pesan error dari server jika ada
                if (err.response) {
                    setError(err.response.data.message || "An error occurred");
                } else {
                    setError(err.message || "An unknown error occurred");
                }
            })
            .finally(() => {
                setLoading(false); // Matikan loading setelah selesai
            });
    };

    // 4. Variabel untuk mengontrol tampilan Error & Loading
    const errorInfo = error ? (
        <div className="bg-red-200 mb-5 p-4 text-sm font-light text-gray-600 rounded flex items-center border border-red-300">
            <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
            {error}
        </div>
    ) : null;

    const loadingInfo = loading ? (
        <div className="bg-gray-200 mb-5 p-4 text-sm rounded flex items-center text-gray-600">
            <ImSpinner2 className="me-2 animate-spin text-green-500" />
            Mohon Tunggu...
        </div>
    ) : null;

    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
                Welcome Back 👋
            </h2>

            {/* Menampilkan pesan error atau loading jika state aktif */}
            {errorInfo}
            {loadingInfo}

            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Username / Email
                    </label>
                    <input
                        type="text"
                        name="email" // Harus sama dengan key di dataForm
                        value={dataForm.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                        placeholder="you@example.com"
                        disabled={loading}
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        name="password" // Harus sama dengan key di dataForm
                        value={dataForm.password}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:ring-green-500 focus:border-green-500"
                        placeholder="********"
                        disabled={loading}
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 ${
                        loading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                >
                    {loading ? "Processing..." : "Login"}
                </button>
            </form>
        </div>
    );
}