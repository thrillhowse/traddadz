import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Login from './login/Login'
import Journal from './journal/Journal'

export default function App() {
  const [account, setAccount] = useState(null)
  const [signedOut, setSignedOut] = useState(false)

  function endSession() {
    setAccount(null)
    setSignedOut(true)
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {account ? (
        <Journal account={account} onSignOut={endSession} />
      ) : (
        <Routes>
          <Route path="/login" element={<Login onSignIn={setAccount} signedOut={signedOut} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}
