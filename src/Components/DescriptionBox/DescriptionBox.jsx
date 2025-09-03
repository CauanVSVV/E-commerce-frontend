import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>  
        </div>
        <div className="descriptionbox-description">
            <p>Experience premium quality and style with this carefully crafted product.</p>
            <p>Made with attention to detail and designed for modern comfort, this item combines functionality with contemporary aesthetics to enhance your everyday experience.</p>
        </div>
    </div>
  )
}

export default DescriptionBox