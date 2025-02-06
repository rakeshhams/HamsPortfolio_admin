import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export function AuthLayout() {
  const navigate = useNavigate();

  const { isAuth } = useSelector((state) => state.auth);
  if (isAuth) {
    return <Navigate to="/home" replace />;
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#F0BB9B] to-[#F19D6A]">
        <div className="w-full">
          <Outlet />
        </div>
      </div>
    </>
  );
}
