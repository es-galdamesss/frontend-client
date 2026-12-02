import { BrowserRouter, Route, Routes } from 'react-router-dom'

import NavigationBar from './components/NavigationBar'
import HomeContainer from './containers/HomeContainer'
import ImplementationContainer from './containers/ImplementationContainer'
import { SismosProvider } from './context/SismosContext'

function App() {
  return (
    <BrowserRouter>
      <SismosProvider>
        <NavigationBar />

        <Routes>
          <Route path="/" element={<HomeContainer />} />
          <Route path="/implementacion" element={<ImplementationContainer />} />
        </Routes>
      </SismosProvider>
    </BrowserRouter>
  )
}

export default App
