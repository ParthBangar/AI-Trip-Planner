"use client"

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import Link from "next/link";
import { SignInButton, useUser } from '@clerk/nextjs';


const menuOptions =[
  {
    name:'Home',
    path:'/'
  },
  {
    name:'Pricing',
    path:'/pricing'
  },
  {
    name:'Contact Us',
    path:'/contact-us'
  }
]

const Header = () => {

  const {user}= useUser();

  return (
    <div className='flex justify-between items-center p-4 '>
        {/* Logo */}
        <div className='flex gap-2 items-center'>
            <Image src={'/logo.svg'} alt='logo' width={30} height={30}/>
            <h2 className='font-bold text-2xl cursor-pointer'>AI Trip Planner</h2>
        </div>
        

        {/* Menu Options */}
       <div className='flex gap-8 items-center'>
        {menuOptions.map((menu, index) => (
        <Link 
          key={menu.path || index}  // ✅ Add a unique key here
          href={menu.path}
        >
          <h2 className='text-lg hover:scale-110 transition-all hover:text-primary'>
          {menu.name}
          </h2>
        </Link>
        ))}
      </div>

        {/* Get Started Button */}
        {!user? <SignInButton mode='modal'>
          <Button>Get Started</Button>
        </SignInButton>:
        <Link href={'/create-trip'}>
          <Button>Create New Trip</Button>
        </Link>
        }

    </div>
  )
}

export default Header