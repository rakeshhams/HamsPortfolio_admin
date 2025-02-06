import { Outlet, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export function PublicLayout() {
//   const { isAuth } = useSelector(state => state.auth)
// console.log(isAuth);
//   if (isAuth) {
//     return <Navigate to="/dashboard" replace />
//   }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  )
}