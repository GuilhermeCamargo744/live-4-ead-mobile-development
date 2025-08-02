import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ICurrentPokemon } from './interface-current-Pokemon';


const initialState: ICurrentPokemon = {
  pokemon: {}
}

export const CurrentPokemonSlice = createSlice({
  name: 'CurrentPokemon',
  initialState,
  reducers: {
    requestPokemon: (state, action:PayloadAction<ICurrentPokemon | any>) => {
      state.pokemon = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { requestPokemon } = CurrentPokemonSlice.actions

export default CurrentPokemonSlice.reducer