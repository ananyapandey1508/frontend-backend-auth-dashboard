import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await API.post("/auth/register", data);
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} placeholder="Name" />
        <br />
        <br />
        <input {...register("email")} placeholder="Email" />
        <br />
        <br />
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
        />
        <br />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
