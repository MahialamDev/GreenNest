import React, { useState } from 'react';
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

    onAuthStateChanged(auth, (CurrentUser) => {
        setUser(CurrentUser)
        setLoading(false)
    })

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;