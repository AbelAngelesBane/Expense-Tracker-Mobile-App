import { useRouter } from 'expo-router'
import {styles} from "../assets/styles/home.styles.js"
import { Text, View, Image, TouchableOpacity, FlatList, Alert} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '../constants/colors'


export  const NoTransactionFound = () => {

    const router = useRouter()

    return (
        <View style={styles.emptyState}>
            <Ionicons name="receipt-outline"
            size={60}
            color={COLORS.textlight}
            style={styles.emptyStateIcon}/>
            <Text style={styles.emptyStateIcon}>No Transaction Yet</Text>
            <Text style={styles.emptyStateText}>
                Start tracking your finances by adding your first transaction
            </Text>
            <TouchableOpacity style={styles.emptyStateButton} onPress={ ()=> router.push("/create")}>
                <Ionicons name="add-circle" size={18} color={COLORS.white}/>
                <Text style={styles.emptyStateButtonText}>Add transaction</Text>
            </TouchableOpacity>
        </View>
    )
}