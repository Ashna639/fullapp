import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../contexts/userContext.jsX'
import { Navigate } from 'react-router-dom'
const PrivateRoute = ({children}) => {
    const {token} = useContext(UserContext)
  return token ? children : <Navigate to={'/login'} replace /> 
}

export default PrivateRoute
