import React from 'react'
import "./Contect.css"
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
function index() {
  return (
    <>
        <h1>Follow On</h1>
        <div className="contanier">
            <a href="https://www.instagram.com/epic_movie123/"><FaInstagram size={40} className='insta'/></a>
            <a href="https://t.me/+gbVTBY7biTM4ZjM9"><FaTelegram size={40}/></a>
            
        </div>
    </>
  )
}

export default index
