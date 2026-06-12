import { api } from "@/api/axiosInstance";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const handleLogin = async () => {
    try {
      const loginResponse = await api.post('/login', { email, password })
      const token = loginResponse.data.token
      localStorage.setItem('user_token', token)

      const perfilResponse = await api.get('/perfil')
      setMessage(perfilResponse.data.message)

    } catch (error) {
      setMessage("Credenciais inválidas.")
    }
  }

  const handlePerfil = async () => {
    try {
      const perfilResponse = await api.get('/perfil')
      setMessage(perfilResponse.data.message)
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Falha ao acessar /perfil.'
      setMessage(errorMessage)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '12px', backgroundColor: 'black' }}>
      <h1 style={{ color: '#ffffff' }}>Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: '8px', width: '300px', border: '1px solid #ffffff', borderRadius: '4px' }}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: '8px', width: '300px', border: '1px solid #ffffff', borderRadius: '4px' }}
      />
      <button onClick={handleLogin} style={{ padding: '8px 24px', cursor: 'pointer', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px' }}>
        Entrar
      </button>
      <button onClick={handlePerfil} style={{ padding: '8px 24px', cursor: 'pointer', backgroundColor: '#1f2937', color: 'white', border: 'none', borderRadius: '4px' }}>
        Chamar /perfil
      </button>
      {message && <p style={{ color: message.includes('inválidas') || message.includes('negado') ? 'red' : 'green' }}>{message}</p>}
    </div>
  );
}