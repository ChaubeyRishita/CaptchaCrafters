import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { toast } from "sonner";
import { createSupabaseClient } from "../lib/supabase-client";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const schema = yup.object().shape({
  name: yup.string().required("Name is required").min(3,"Name must be at least 3 characters"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
});

const Signup = () => {
  const navigate = useNavigate();
  const supabase = createSupabaseClient();

  const [loginWithOAuth,setLoginWithOAuth] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleNameChange = (e) => {
    let val = e.target.value;
    val = val.replaceAll(/[^a-z A-Z]/gmi,"");
    setValue("name", val);
  }

  const onSubmit = async (data) => {
    const {data:{user},error} = await supabase.auth.signUp({email:data.email,password:data.password,options:{emailRedirectTo:import.meta.env.VITE_SUPABASE_AUTH_REDIRECT_URL}});
    if(user){
      toast.success("Signup Success",{position: "top-right"});
      navigate("/login");
    }
    if(error){      
      toast.error(error.message,{position: "top-right"});
    }
  };

  async function signInWithGithub() {
    setLoginWithOAuth(true);
    await supabase.auth.signInWithOAuth({
      provider: 'github',
    });
    setLoginWithOAuth(true);
  }

  async function signInWithGoogle() {
    setLoginWithOAuth(true);
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    setLoginWithOAuth(true);
  }

  return (
    <div className="h-[calc(100vh-5rem)] bg-primary flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset disabled={isSubmitting || loginWithOAuth}>
            <input
              {...register("name")}
              placeholder="Name"
              className="mb-3 p-2 border rounded w-full"
              onChange={handleNameChange}
            />
            <p className="text-red-600 text-sm">{errors.name?.message}</p>
            <input
              {...register("email")}
              placeholder="Email"
              className="mb-3 p-2 border rounded w-full"
            />
            <p className="text-red-600 text-sm">{errors.email?.message}</p>
            <input
              type="password"
              {...register("password")}
              placeholder="Password"
              className="mb-3 p-2 border rounded w-full"
            />
            <p className="text-red-600 text-sm">{errors.password?.message}</p>
            <button
              type="submit"
              className="w-full rounded-md theme-btn hover:bg-black hover:text-white flex justify-center items-center gap-2"
            >
            {isSubmitting && <Loader2 className="animate-spin" />}
              Sign Up
            </button>
          </fieldset>
        </form>
        <hr className="my-7 border-t-2 border-gray-400" />
        <div className="flex flex-col items-center mt-4">
        <button
          onClick={signInWithGoogle}
          className="bg-red-500 text-white p-2 flex gap-2 items-center justify-center rounded w-full mb-2"
        >
          <FaGoogle />
          <span>Sign Up with Google</span>
        </button>
        <button
          onClick={signInWithGithub}
          className="bg-gray-800 text-white p-2 flex gap-2 items-center justify-center rounded w-full"
        >
          <FaGithub />
          Sign Up with GitHub
        </button>
      </div>
      </div>
    </div>
  );
};

export default Signup;
