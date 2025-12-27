import Footer from '@/components/Footer'
import NavbarReserve from '@/components/villa/reserve/NavbarReserve'
import ReservePage from '@/components/villa/reserve/ReservePage'
import ReserveRouter from '@/components/villa/reserve/ReserveRouter'
import React from 'react'

export default function page() {
    return (
        <div>
            <NavbarReserve/>
            <ReserveRouter/>
            <Footer/>
        </div>
    )
}
