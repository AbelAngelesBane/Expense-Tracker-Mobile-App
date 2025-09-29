import { View, Text, TouchableOpacity } from "react-native"
import {styles} from '../assets/styles/home.styles'
import { Ionicons } from '@expo/vector-icons'
import {COLORS} from '../constants/colors'
import {formatDate} from '../app/utils/dateFormatter'


const CATEGORY_ICONS ={
    "Food & Drinks": "fast-food",
    Shopping: "cart",
    Transportation: "car",
    Entertainment: "film",
    Bills: "receipt",
    Other:"ellipsis-horizontal"
}

// Utility function to format date as 'YYYY-MM-DD'


export const TransactionItem = ({item, onDelete}) => {
    const isIncome = Math.sign(item.amount) === 1
    const iconName = CATEGORY_ICONS[item.category]  || "pricetag-outline"

    return (
        <View style={styles.transactionCard}>
            <TouchableOpacity style={styles.transactionContent}>
                <View style={styles.categoryIconContainer}>
                    <Ionicons name={iconName} size={22} color={isIncome ? COLORS.income : COLORS.expense}></Ionicons>
                </View>
                <View style={styles.transactionLeft}>
                    <Text style={styles.transactionTitle}>{item.title}</Text>
                    <Text style={styles.category}>{item.category}</Text>
                </View>
                <View style={styles.transactionRight}>
                    <Text style={[styles.transactionAmount, {color: isIncome ? COLORS.income : COLORS.expense}]}>
                        {isIncome ? "+" : "-"}{Math.abs(parseFloat(item.amount)).toFixed(2)}
                    </Text>
                    <Text style={styles.transactionDate}>{formatDate(item.transactionDate)}</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.id)}>
                <Ionicons name="trash-outline" size={20} color={COLORS.expense}/>
            </TouchableOpacity>
        </View>
    )
}