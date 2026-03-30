import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export const Appcontext = createContext()

const AppcontextProvider =(props)=>{

    const[user,setUser]=useState(null);
    const[showlogin,setshowlogin]=useState(false);

    const [token,setToken]=useState(localStorage.getItem
        ('token'))

    const[credit,setcredit]= useState(0)
    const backendurl = import.meta.env.VITE_BACKEND_URL

    const navigate = useNavigate()

    const loadcreditdata =async()=>{
        try {
            const {data}= await axios.get(backendurl+
                '/api/user/credits',{headers:{token}})

                if(data.success){
                    setcredit(data.credit)
                    setUser(data.user)

                }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const generateImage = async (prompt) =>{
        try {
             const {data} = await axios.post(backendurl + 
            '/api/image/generate-image', {prompt},{headers:{token}})

            if(data.success){
                loadcreditdata()
                return data.resultImage
            }else{
                toast.error(data.message)
                loadcreditdata()
                if(data.creditBalance === 0){
                    navigate('/buy')

                }
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const logout =()=>{
        localStorage.removeItem('token')
        setToken('')
        setUser(null)
        navigate('/')
    }

    useEffect(()=>{
        if(token){
            loadcreditdata()
        }
    },[token])



    const value={ user ,setUser ,showlogin ,setshowlogin ,backendurl,
        token,setToken,credit,setcredit,loadcreditdata,logout,generateImage}

    return(
        <Appcontext.Provider value={value}>
            {props.children}
        </Appcontext.Provider>

    )
}

export default AppcontextProvider