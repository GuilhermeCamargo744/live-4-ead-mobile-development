import { RootState } from "@/src/store/store"
import { Image, Text, View } from "react-native"
import { useSelector } from "react-redux"

export const Details = () => {
    const counterValue = useSelector((state: RootState) => state.counter.value)
    const currrentPokemon = useSelector((state: RootState) => state.currentPokemon.pokemon)


    return (
        <View>
            <Text>TELA DETALHES</Text>
            <Text>VALOR DO CONTADOR: {counterValue}</Text>
            <Image
                source={{uri: currrentPokemon.sprites?.versions?.["generation-v"]["black-white"].animated?.front_default}}
                style={{
                height: 200,
                width: 200
                }}
            />
        </View>
    )
}