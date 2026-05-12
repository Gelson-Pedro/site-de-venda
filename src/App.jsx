import { useState } from 'react'
import './App.css'
import Cabecalho from './componentes/cabecalho'
import Corpo from './componentes/Corpo'
import Rodape from './componentes/Rodape'


function App() {
  return (
    <div>
      <Cabecalho/> 
      <Corpo/> 
      <Rodape/>
    </div>
  )
}
export default App