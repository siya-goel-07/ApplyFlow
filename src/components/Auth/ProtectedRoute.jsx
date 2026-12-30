import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

function ProtectedRoute() {
    const { session, loading } = useAuth()

    if (loading) {
        return <p>Checking authentication...</p>
    }

    return session ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute