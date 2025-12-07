import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './pages/Cart'
import Product from './pages/Product'
import { Navbar } from './components/Navbar'
import { Provider } from 'react-redux'
import { store } from './store/store'

function App() {

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/cart' element={<Cart />} />
            <Route path='/product' element={<Product />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App
