import {useEffect,useState} from 'react';
import Home from './pages/Home';

function App(){
  const [loading, setLoading] = useState(true);

  useEffect(() =>{
    setTimeout(() =>{
      setLoading(false);
    },5000);
    
  },[]);

  if(loading){
    return <h1>Loading...</h1>;
  }

  return<Home /> ;
}
export default App;