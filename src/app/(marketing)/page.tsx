import React from 'react'
import Carrousel from '@/src/components/ui/Carrousel/Carrousel'
import { Button } from '@/src/components/ui/Buttons/Button/Button'

const Home = () => {
  return (
    <section >
       {/* Solo el contenido de la Landing */}
       <Carrousel />
 {/* FEATURES */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Fast setup", "Secure by default", "Scalable architecture"].map(
              (feature) => (
                <div
                  key={feature}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-lg mb-2">{feature}</h3>
                  <p className="text-sm text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Starter", "Pro", "Enterprise"].map((plan) => (
              <div key={plan} className="border rounded-2xl p-8 text-center">
                <h3 className="font-semibold text-xl mb-4">{plan}</h3>
                <p className="text-4xl font-bold mb-6">$29</p>
                <Button className="w-full">Choose Plan</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6 space-y-6">
          <h2 className="text-3xl font-bold">Ready to get started?</h2>
          <p className="text-blue-100">
            Join thousands of teams already using MyProduct
          </p>
          <Button variant="secondary">Create Account</Button>
        </div>
      </section>
    </section>
  )
}

export default Home