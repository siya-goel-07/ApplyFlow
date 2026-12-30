/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState ,useContext } from "react";
import supabase from "../../supabase/supabaseClient";

const AuthContext = createContext()

export function AuthProvider({children}){
    const[session , setSession] = useState(null)
    const[loading,setLoading] = useState(true)

    useEffect(()=>{
        supabase.auth.getSession().then(({data}) => {
            setSession(data.session)
            setLoading(false)
        })

        const {data : listener} = supabase.auth.onAuthStateChange((_event , session) => {
            setSession(session)
            setLoading(false)
    }
)

        return () => {
            listener.subscription.unsubscribe()
        }
    } , [])

    return(
        <AuthContext.Provider value={{ session, loading }}>
            {children}
        </AuthContext.Provider>
     )
}

export function useAuth() {
    return useContext(AuthContext)
}