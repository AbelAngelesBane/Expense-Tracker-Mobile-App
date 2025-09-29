import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Text, View, Image, TouchableOpacity, FlatList, Alert, RefreshControl} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import {useTransactions} from '../../hooks/useTransactions.js'
import { useEffect, useState } from 'react'
import {styles} from "../../assets/styles/home.styles.js"
import { useRouter } from 'expo-router'
import { SignOutButton } from '../../components/SignOutButton.jsx'
import { BalanceCard } from '../../components/BalanceCard.jsx'
import { TransactionItem } from '../../components/TransactionItem.jsx'
import { NoTransactionFound } from '../../components/NoTransactionFound.jsx'

export default function RootPage() {
  const { user } = useUser()
  const router = useRouter()
  const [refreshing, setRefreshing] = useState(false)
  
  const {transactions, summary, isLoading, loadData, deleteTransaction, baseUrl} = useTransactions(user.id)

  useEffect(()=>{
    loadData(); 
  },[loadData])

  const onRefresh = async () =>{
    setRefreshing(true)
    await loadData();
    setRefreshing(false)
  }

  console.log("trabsactions",transactions)
  console.log("summmsßary", summary)

  const handleDelete = (id)=>{
    Alert.alert("Delete transaction?", "Are you sure you want to delete?",
    [{text:"Cancel",style:"cancel"},
      {text:"Delete", style:"destructive", onPress: () => deleteTransaction(id)}
    ]
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}> 
        {/*HEADER*/}
        <View style={styles.header}>
          {/*LEFT*/}
          <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.headerLogo}
              resizeMode='contain'
              />
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.usernameText}>{user.emailAddresses[0]?.emailAddress.split("@")[0]}</Text>
            </View>
          </View>
          {/*Right*/}
            <TouchableOpacity style={styles.addButton} onPress={() => router.push("/create")}>
              <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
            <SignOutButton/>
          </View>
        <BalanceCard summary={summary}/>
        <View style={styles.transactionsHeaderContainer}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
        </View>          
        </View>
        {
        transactions === undefined || transactions.length === 0 ?
        <NoTransactionFound/> :
        <FlatList 
          style={styles.transactionsList}
          contentContainerStyle={styles.transactionsListContent}
          data={transactions}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
          renderItem={({item}) => (
            <TransactionItem item={item} onDelete={handleDelete}/>
          )}/> }
      </View> 
  )
}