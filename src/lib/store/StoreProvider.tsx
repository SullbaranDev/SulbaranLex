'use client'
import { useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore, AppStore } from './makeStore'

export default function StoreProvider({
  children
}: {
  children: React.ReactNode
}) {
  const storeRef = useRef<AppStore>(null)
  
  if (!storeRef.current) {
    // Aquí usamos la función del archivo anterior
    storeRef.current = makeStore()
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}