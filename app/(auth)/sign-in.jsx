import { useSignIn } from '@clerk/clerk-expo'
import { Link, useRouter } from 'expo-router'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Image } from 'expo-image'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useState, useEffect } from 'react'
import { Ionicons } from '@expo/vector-icons'
import {styles} from '../../assets/styles/auth.styles'
import {COLORS} from '../../constants/colors'


export default function Page() {
  const { signIn, setActive, isLoaded } = useSignIn()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
  const [error,setError] = useState('') 
  const [isButtonDisabled, setButton] = useState(true)
  const [isTextSecured, setTextSecurity] = useState(true)
  const [iconName, setIcon] = useState('eye-outline')

  useEffect(()=>{
    if(emailAddress.length === 0 || password.length === 0) {
      setButton(true)}
    else{
      setButton(false) } 
  },[emailAddress,password])

  useEffect(() => {
    if (isTextSecured === true) {
      setIcon("eye-off-outline");
    } else {
      setIcon("eye-outline");
    }
  },[isTextSecured])


  // Handle the submission of the sign-in form
  const onSignInPress = async () => {
    setError('')
    if (!isLoaded) return

    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress.trim(),
        password,
      })

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId })
        router.replace('/')
      } else {
        // If the status isn't complete, check why. User might need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2))
        setError(signInAttempt)
        
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
      console.error(err.errors.code)
      setError(err.errors[0].message)
      
    }
  }


  return (
    <KeyboardAwareScrollView extraScrollHeight={200} enableOnAndroid={true} contentContainerStyle={styles.container} scrollEnabled={true}>
      <Image style={styles.illustration} source={require("../../assets/images/revenue-1.png") }/>
      <Text style={styles.title}>Welcome Back</Text>
      {error ? 
        <View style={styles.verificationError}>
          <Ionicons name="alert-circle" size={20} color={COLORS.expense}/>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={() => setError("")}>
          <Ionicons name="close" size={20} color={COLORS.expense}/>
          </TouchableOpacity>
        </View> : null}
      
      <TextInput
      style={styles.input}
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        onChangeText={(emailAddress) => {setEmailAddress(emailAddress)}}
        ico
      />

      <View style={styles.viewInput}>
      <TextInput
        style={styles.passwordInput}
        value={password}
        placeholder="Enter password"
        secureTextEntry={isTextSecured}
        onChangeText={(password) => setPassword(password)}
      />
      <TouchableOpacity onPress={() =>    isTextSecured ? setTextSecurity(false) : setTextSecurity(true)}>
        <Ionicons name={iconName} size={20} style={styles.icpassword}/>
      </TouchableOpacity>
      </View>

      <TouchableOpacity disabled={isButtonDisabled} onPress={onSignInPress} style={ [styles.button, isButtonDisabled && styles.buttonDisabled]}>
        <Text>Continue</Text>
      </TouchableOpacity>

      <View style={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
        <Link href="/sign-up" style={styles.footerContainer}>
          <Text>Don&apos;t have an account? Sign up</Text>
        </Link>
      </View>
    </KeyboardAwareScrollView>
  )
}