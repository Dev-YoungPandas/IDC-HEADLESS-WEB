import './App.css'
import DanMaxPage from './components/Danmax'
import { useLenis } from './hooks/useLenis'

function App() {
  
  useLenis();

  return (
    <>
      <DanMaxPage />
    </>
  )
}

export default App