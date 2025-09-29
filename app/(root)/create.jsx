import { View, Text, Alert, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native'
import React, { useReducer, useState } from 'react'
import { useRouter } from 'expo-router'
import { useUser } from '@clerk/clerk-expo'
import {styles} from "../../assets/styles/create.styles.js"
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '../../constants/colors.js'
import { API_URL } from '../../constants/api.js'



const CATEGORIES = [
    {id: "food", name:"Food & Drinks", icon: "fast-food"},
    {id: "shopping", name:"Shopping", icon: "cart"},
    {id: "transportation", name:"Transportation", icon: "car"},
    {id: "entertainment", name:"Entertainment", icon: "film"},
    {id: "bills", name:"Bills", icon: "receipt"},
    {id: "income", name:"Income", icon: "cash"},
    {id: "other", name:"Other", icon: "ellipsis-horizontal"},
]


const CreateScreen = () => {
    const router = useRouter()
    const {user} = useUser()


    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState(0)
    const [selectedCategory, setCategory] = useState("")
    const [isExpense, setIsExpense] = useState(true)
    const [isLoading, setIsLoading] = useState(false)

    const handleCreate = async () =>{
        if(!title.trim())return Alert.alert("Error", "Please enter a transaction title")
        if(!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
            Alert.alert("Error", "Please enter a valid amount")
            return;
        }
        if(!selectedCategory && isExpense) return Alert.alert("Error", "Please select a category");

        try {
            const formattedAmount = isExpense ? -Math.abs(amount) : Math.abs(amount)
            console.log("isnan", isNaN(formattedAmount))





            const response = await fetch(`${API_URL}/transaction`,{
                method:'POST', 
                headers:{
                    'Content-Type':'application/json',
                    'Accept':'application/json'
                },
                body:JSON.stringify({
                    user_id: user.id,
                    title,
                    amount:formattedAmount,
                    category: selectedCategory
                })
            })


            if (!response.ok){
                const errorData = await response.json()
                console.log("Response", errorData)
                throw new Error(errorData.error || "Failed to create transaction" ) 
            }

            Alert.alert("Success", "Transaction Created")
            router.back()
            
        } catch (error) {
            console.log("api url: ", API_URL)
            console.log("thrown error: ", error)
            Alert.alert("Error ", error.error)
        }
        finally{
            setIsLoading(false)
        }
    }

  return (
    <View style={styles.container}>
    {/*Header*/}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name='arrow-back' size={24} color={COLORS.text}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Transaction</Text>
        <TouchableOpacity
            style={[styles.saveButtonContainer, isLoading && styles.saveButtonDisabled]}
            onPress={handleCreate}
            disabled={isLoading}>
        <Text style={styles.saveButton}>{isLoading ? "Saving.." : "Save"}</Text>
        {!isLoading && <Ionicons name="checkmark" size={18} color={COLORS.primary}/>}
        </TouchableOpacity>
      </View>

      {/*Expense Selector*/}  
      <View style={styles.card}>
        {/*Expense*/}
        <View style={styles.typeSelector}>
            <TouchableOpacity
                style={[styles.typeButton, isExpense && styles.typeButtonActive]}
                onPress={() => setIsExpense(true)}>
                <Ionicons 
                    name="arrow-down-circle"
                    size={22}
                    color={isExpense ? COLORS.white : COLORS.expense}/>
                <Text style={[styles.typeButtonText, isExpense && styles.typeButtonTextActive]}>
                    Expense
                </Text>

            </TouchableOpacity>
            {/*Income*/}
            <TouchableOpacity
                style={[styles.typeButton, !isExpense && styles.typeButtonActive]}
                onPress={() => setIsExpense(false)}>
                <Ionicons 
                    name="arrow-up-circle"
                    size={22}
                    color={!isExpense ? COLORS.white : COLORS.expense}/>
                <Text style={[styles.typeButtonText, !isExpense && styles.typeButtonTextActive]}>
                    Income
                </Text>
            </TouchableOpacity>
        </View>

        {/*Amount container*/}
        <View style={styles.amountContainer}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
                style={styles.amountInput}
                placeholder='0.00'
                placeholderTextColor={COLORS.textlight}
                value={amount}
                onChangeText={setAmount}
                keyboardType='numeric'
            />
        </View>

        <View style={styles.inputContainer}>
            <Ionicons name='create-outline' size={22} color={COLORS.textlight} style={styles.inputIcon}/>
            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder='Transaction Title'
                style={styles.input}
                placeholderTextColor={COLORS.textlight}/>
        </View>
        { isExpense && <>
         <Text style={styles.sectionTitle}>
            <Ionicons name='pricetag-outline' size={16} color={COLORS.text}/>
            CATEGORY 
        </Text>
        <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => (
                <TouchableOpacity
                    key={category.id}
                    style={[styles.categoryButton, selectedCategory === category.name && styles.categoryButtonActive]}
                    onPress={() => setCategory(category.name)}>
                    <Ionicons 
                        name={category.icon}
                        size={20}
                        color={selectedCategory === category.name ? COLORS.white : COLORS.text}
                        style={styles.categoryIcon}/>
                <Text style={[styles.categoryButtonText, selectedCategory === category.name && styles.typeButtonTextActive]}>{category.name}</Text>
                </TouchableOpacity>
            ))}
        </View>       
        </>

        }


      </View>

      {isLoading && 
      <View style={styles.loadingContainer}> 
        <ActivityIndicator size="large" color={COLORS.primary}/>  
      </View>}
    </View>
  )
}

export default CreateScreen