import React from 'react'
import './DescriptionBox.css'

export const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">
          Description
        </div>
        <div className="descriptionbox-nav-box fade">
          Reviews (123)
        </div>
      </div>  {/* ✅ نهاية navigator */}

      <div className="descriptionbox-description">  {/* ✅ برّا navigator */}
        <p>A modern and elegant fashion e-commerce store offering a wide range of 
        stylish, high-quality clothing for men, women, and kids. Browse through our 
        carefully curated collections, filter products by category, explore detailed 
        product pages, and enjoy a smooth, seamless shopping cart experience designed 
        for every fashion lover.</p>
      </div>

    </div>
  )
}