import { useCallback, useEffect, useState } from "react"
import { Alert } from "react-native"
import {API_URL} from "../constants/api" 


export const useTransactions = (userId) => {
    const [transactions, setTransactions] = useState([])
    const [summary, setSummary] = useState({
        balance: 0,
        income: 0,
        expenses:0
    })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)



    const getTransactions = useCallback(async () => {
            try {
                const response = await fetch(`${API_URL}/transaction/${userId}`)
                const data = await response.json()
                if(Array.isArray(data.transactions)) setTransactions(data.transactions)
                else setTransactions([])
            }   catch (error) {
                setError(error.message)
                console.log("ERROR IN TRANSACTION",error.message)
            }
        }, [userId,API_URL])

    const getSummary= useCallback(async () => {
        console.log(API_URL)
         try {
            const response = await fetch(`${API_URL}/transaction/summary/${userId}`)
            const data = await response.json()
            setSummary(data.message)
         } catch (error) {
            setError(error.message)
            console.log("ERROR IN SUMMARY",error.message)
         }
    }, [userId,API_URL]) 



    
    const loadData = useCallback(async ()=>{
        if (!userId) return
        setIsLoading(true)
        try {
            await Promise.all(getTransactions(),getSummary())
        } catch (error) {
            console.error("error loading data")
        }finally{
            setIsLoading(false)
        }
    },[getTransactions,getSummary,userId])



    const deleteTransaction= async (userId) => {
         try {
            const response = await fetch(`${API_URL}/transaction/${userId}`, {method: "DELETE"})
            if(!response.ok) throw new Error("Failed to delete transaction")
            loadData()
            Alert.alert("Sucess", "Transaction deleted successfully")
         } catch (error) {
            setError(error.message)
            Alert.alert("Error: ", error.message)
         }
    }  

    return {transactions, summary, isLoading, loadData, deleteTransaction}


}