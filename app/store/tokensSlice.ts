import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Token } from '@/app/components/molecules/TokenRow';

const initialState: { tokens: Token[] } = {
  tokens: [
    
    { icon: 'https://i.imgur.com/3f4e8kv.png', name: 'Kefan', symbol: 'KEFAN', time: '2s', price: 0.0243, marketCap: 4710, volume: 362, tx: 3 },
    { icon: 'https://i.imgur.com/r6JjS5z.png', name: 'BRO', symbol: 'BRO', time: '1s', price: 0.0228, marketCap: 18900, volume: 5000, tx: 17 },
    { icon: 'https://i.imgur.com/mI3vo5b.png', name: 'TNSR', symbol: 'TNSR', time: '9s', price: 0.0310, marketCap: 666000, volume: 19000, tx: 22 },
  ],
};

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    updateTokenPrice(state, action: PayloadAction<{ symbol: string; change: number }>) {
      const token = state.tokens.find(t => t.symbol === action.payload.symbol);
      if (token) {
        // Update price and other metrics to simulate activity
        token.price += action.payload.change;
        token.marketCap += action.payload.change * 100000;
        token.tx += 1;
      }
    },
  },
});

export const { updateTokenPrice } = tokensSlice.actions;
export default tokensSlice.reducer;