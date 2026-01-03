import React from 'react'
import LandingPageLayout from '@/src/components/layout/LandingLayout/LandingLayout'

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <LandingPageLayout>
       {children} 
    </LandingPageLayout>
  )
}

export default layout