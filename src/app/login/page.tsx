import LoginPage from '@/components/Login/Login'
import React from 'react'

const page = () => {
  return (
    <>
      <LoginPage
        leftImageSrc="/images/1.png"
        welcomeText="Welcome Back!"
        input1Label="Employee ID"
        input1Placeholder="Enter your Employee ID"
        input2Label="Password"
        input2Placeholder="Enter your Employee Password"
        submitText="Let's Get Going!"
        forgotPassword='Forgot Password?'
      />
    </>
  )
}

export default page