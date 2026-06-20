import { createUserWithEmailAndPassword, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile,  } from 'firebase/auth';

import { auth } from '../../firebase/firebase.init';
import { AuthContext } from '../AuthContext/AuthContext';
import { useEffect, useState } from 'react';


const AuthProvider = ({children}) => {
    const [loading, setLoading] = useState(true)

    const githubProvider = new GithubAuthProvider()
    const provider = new GoogleAuthProvider()
    const [user, setUser] = useState(null)
    const createUser = (email, password) =>{
       return  createUserWithEmailAndPassword(auth, email, password)
    }
    const signInUser = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
       
    }
    const updateUser = (displayName, photoURL) =>{
       return updateProfile(auth.currentUser,{
            displayName,
            photoURL
        })

    }
     useEffect (() =>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser =>{
            setUser(currentUser)
            setLoading(false)
        }))
        return () => unsubscribe()
     },[])
     const signInWithGoogle = () =>{
       return signInWithPopup(auth, provider)
        .then(result =>{
            setUser(result.user)
        })

       
        .catch(error => {
            console.log(error.message);
        })
     }
     const logOut = () =>{
        return signOut(auth)
     }
      const signInWithGithub = () =>{
            return signInWithPopup(auth, githubProvider)
            .then(result => {
                setUser(result.user)
            })
            .catch(error =>{
                console.log(error.message);
            })
        }
    

    const authInfo = {
        updateUser,
        loading,
        setLoading,
        signInWithGithub,
        logOut,
        signInWithGoogle,
        user,
        createUser,
        signInUser
    }
    return (
       <AuthContext.Provider value={authInfo}>
        {children}

       </AuthContext.Provider>
    );
};

export default AuthProvider;