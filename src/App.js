import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store/store';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={
              <>
                <Header />
                <ProductList />
              </>
            } />
            <Route path="/cart" element={
              <>
                <Header />
                <CartItem />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;