import { StrictMode } from 'react' 
import { createRoot } from 'react-dom/client' 
import './index.css' 
//import App from './App.jsx' 
import Welcome from './Myapp.jsx' 
import Product from './Product.jsx' 
import DiscountCalculator from './DiscountCalculator.jsx'


createRoot(document.getElementById('root')).render( 
<StrictMode> 
{/*<App/>*/} 
<Welcome name= "James"/> 
<Product product Name="Laptop" price={800} /> 
<DiscountCalculator productName="Laptop" price={1000}/>
</StrictMode> 
)