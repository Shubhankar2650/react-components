import React from 'react'

const Footer = () => {
    const date = new Date().getFullYear();
    return (
        <div className='footer'>
            <div>
                <p>Made with ❤️ by Shubhankar &#x2117; {Date} copyrights-reserved</p>
            </div>
        </div>
    )
}

export default Footer