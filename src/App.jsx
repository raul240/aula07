import './styles/theme.css'
import './styles/global.css'

import { Container } from './components/container'
import { MainForm } from './components/mainForm'
import { DefaultInput } from './components/DefaultInput'
import { DefaultButton } from './components/DefaultButton'

import { Mail, Lock } from 'lucide-react'

export function App() {
  return (
    <Container>
      <MainForm>
        <h1>Login</h1>

        <DefaultInput
          type="email"
          placeholder="Email"
          Icon={Mail}
        />

        <DefaultInput
          type="password"
          placeholder="Senha"
          Icon={Lock}
        />

        <DefaultButton>
          Entrar
        </DefaultButton>
      </MainForm>
    </Container>
  )
}