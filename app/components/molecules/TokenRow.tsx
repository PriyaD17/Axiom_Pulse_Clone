import React from 'react';

type Token = {
  icon: string;
  name: string;
  symbol: string;
  price: number;
  marketCap: number;
};

const TokenRow = ({ token }: { token: Token }) => {
  return (
    <div className="flex items-center justify-between p-2 hover:bg-gray-800 rounded-md">
      <div className="flex items-center">
        <img src={token.icon} alt={token.name} className="w-8 h-8 rounded-full mr-3" />
        <div>
          <p className="font-semibold">{token.name}</p>
          <p className="text-sm text-gray-400">{token.symbol}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold">${token.price.toFixed(4)}</p>
        <p className="text-sm text-gray-400">MC ${token.marketCap.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default TokenRow;