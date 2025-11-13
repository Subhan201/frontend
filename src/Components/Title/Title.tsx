import React from 'react'
import './Title.css'
interface titleprops{
  subtitle:string,
  title:string
}

const Title:React.FC<titleprops> = ({subtitle,title}) => {
  return (
    <div className='title'>
        <p>{subtitle}</p>
        <h2>{title}</h2>
    </div>
  )
}

export default Title