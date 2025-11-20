import React from 'react';
import TokenRow from '../molecules/TokenRow';

const mockTokens = [
  { icon: 'https://via.placeholder.com/32', name: 'Kefan', symbol: 'KEFAN', price: 0.0236, marketCap: 4710 },
  { icon: 'https://via.placeholder.com/32', name: 'BRO', symbol: 'BRO', price: 0.0228, marketCap: 18900 },

];

const TokenList = () => {
  return (
    <div>
      {mockTokens.map(token => (
        <TokenRow key={token.symbol} token={token} />
      ))}
    </div>
  );
};

export default TokenList;