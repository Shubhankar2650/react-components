import React from 'react'

const Tickets = () => {
    return (
        <div className='ticket'>
            <h2>Title</h2>
            <p>Description</p>
            <div className="button-container">
                <button>Delete</button>
                <button>Edit</button>
            </div>
        </div>
    )
}

export default Tickets