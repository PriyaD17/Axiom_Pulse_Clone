import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
// You will create this action in the next step
import { updateTokenPrice } from '@/app/store/tokensSlice';

const useMockSocket = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(() => {
      
      const randomSymbol = 'KEFAN'; 
      const randomChange = (Math.random() - 0.5) * 0.001;
      dispatch(updateTokenPrice({ symbol: randomSymbol, change: randomChange }));
    }, 2000); 

    return () => clearInterval(interval);
  }, [dispatch]);
};

export default useMockSocket;

