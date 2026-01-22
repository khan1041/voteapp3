
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import store from './redux/store'
import { BrowserRouter } from 'react-router-dom'
//import { PersistGate } from 'redux-persist/integration/react'
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist';
let persistor = persistStore(store);
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
  <StrictMode>
  <Provider store={store}>
  <PersistGate loading={null} persistor={persistor}>
     <App />
     </PersistGate> 
    </Provider>
  </StrictMode>,
  </BrowserRouter>
)
