import LoginPage from '@/components/Login/Login'
import React from 'react'

const page = () => {
  return (
   <>
     <LoginPage
       leftImageSrc="/images/3.png"
       welcomeText="Choose Wisely"
       welcomeSubText="Let’s not make this a weekly occurance"
       headingUnderLogo="Password Reset"
       headingSubUnderLogo="Kindly enter your new password"
       input1Label="New Password"
       input1Placeholder="Enter your New Password"
       input2Label="Confirm New Password"
       input2Placeholder="Re-enter your New Password"
       submitText="Reset Password"
     />
   </>
  )
}

export default page