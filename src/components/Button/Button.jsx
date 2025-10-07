import React from 'react'
import styles from './Button.module.css'
const Button = (props) => {
  const {isOutline,icon,text} = props;//Object destructuring always use when using props
 
  return (
    <button className={props.isOutline ? styles.Outline_btn : styles.primary_btn}>

    {icon}
   {text}

   </button>
  )
}

export default Button