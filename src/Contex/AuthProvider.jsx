import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContex';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.config';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)


    const authInfo = {
        user, 
        setUser,
        error,
        setError,
        loading,
        setLoading
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (CurrentUser) => {
        setUser(CurrentUser)
        setLoading(false)
        })
        
        return () => {
            unSubscribe();
        }

    },[])

    

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;