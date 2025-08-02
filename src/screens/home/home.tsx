import { decrement, increment, incrementByAmount, laranjaTeste } from "@/src/store/slices/counter-slice/counter-slice"
import { requestPokemon } from "@/src/store/slices/current-pokemon/current-pokemon"
import { RootState } from "@/src/store/store"
import axios from 'axios'
import { router } from "expo-router"
import { useEffect } from "react"
import { Button, Text, View } from "react-native"
import { useDispatch, useSelector } from "react-redux"

export const Home = () => {
    const conterValue = useSelector((state: RootState) => state.counter.value)
    const dispatch = useDispatch()

    const requestApi = async () => {
      return await axios.get('https://pokeapi.co/api/v2/pokemon/ditto').then((resp) =>{
        console.log('resp.data', resp.data)
        dispatch(requestPokemon(resp.data))
      })
    }

    useEffect(() => {
        requestApi()
    }, [])

    return (
        <View>
            <Button
                title="+"
                onPress={() => dispatch(increment())}
            />
            <Button
                title="laranja teste"
                onPress={() => dispatch(laranjaTeste())}
            />
            <Button
                title="by amount"
                onPress={() => dispatch(incrementByAmount(120))}
            />
            <Text>{conterValue}</Text>
            <Button
                title="-"
                onPress={() => dispatch(decrement())}
            />
             <Button
                title="Navegar para a próxima tela"
                onPress={() => router.push('/details-screen')}
            />
        </View>
    )
}