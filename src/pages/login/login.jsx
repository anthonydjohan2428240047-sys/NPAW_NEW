
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import loginSchema from "./schemas/login.schemas";
import http from "../../utils/http"; // Sesuaikan lokasi file http kamu
import { useNavigate } from "react-router";

const Login = () => {
  const navigate = useNavigate();
  const [isSubmit, setIsSubmit] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);
    setMessage("");

    console.log(data);

    try {
      const response = await http.post("/login", {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        localStorage.setItem("paw2-auth",response.data?.data?.access_token)
        //paw2 -user
        localStorage.setItem("paw2-user",JSON.stringify(response.data?.data?.user))
        navigate('/home')
    
        
      }
        console.log(response.data);
      

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);

      setIsSuccess(false);

      setMessage(
        error.response?.data?.message ||
        "Login Gagal! Periksa email dan password kamu."
      );

      const apiErrors = error.response?.data?.errors;

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, {
            message: apiErrors[field],
          });
        }
      }

    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form dibawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="text"
                placeholder="Masukkan email kamu"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-rose-600">
                  {errors.email.message}
                </p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan Password kamu"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-indigo-600">
                  {errors.password.message}
                </p>
              )}
            </label>

            <button
              type="submit"
              className="btn btn-circle"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : (
                "Login"
              )}
            </button>

            <button type="reset" className="btn btn-outline">
              Hapus
            </button>

            {message && (
              <p
                className={
                  isSuccess
                    ? "text-green-600 font-bold"
                    : "text-red-600 font-bold"
                }
              >
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
