import { View} from 'react-native'
import React from 'react'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

 export default function SafeScreen ({children}){
    const insets = useSafeAreaInsets();
  return (
    <SafeAreaProvider>
        <View style={{paddingTop:insets.top, flex:1}}>
            {children}
        </View>
    </SafeAreaProvider>

  )
}
