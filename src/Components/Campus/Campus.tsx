import React from 'react'
import './Campus.css'
import gallimg1 from '../../assets/gallery-1.png'
import gallimg2 from '../../assets/gallery-2.png'
import gallimg3 from '../../assets/gallery-3.png'
import gallimg4 from '../../assets/gallery-4.png'
import btnicon from '../../assets/white-arrow.png'
const Campus = () => {
  return (
    <div className='campus'>
        <div className="gallary">
            <img src={gallimg1} alt=''/>
            <img src={gallimg2} alt=''/>
            <img src={gallimg3} alt=''/>
            <img src={gallimg4} alt=''/>
        </div>
        <button className='btn dark-btn'>Some more here<img src={btnicon} alt=''/></button>
    </div>
  )
}

export default Campus