import React from 'react'
import "./cancel.css"
import { Link } from 'react-router-dom'

const Cancel = () => {
  return (
    <div className="wrapper">
      <div className="card">
      <div className="icon">
        <svg viewBox="0 0 24 24"><path d="M12 10.586L16.95 5.636a1 1 0 111.414 1.414L13.414 12l4.95 4.95a1 1 0 11-1.414 1.414L12 13.414l-4.95 4.95a1 1 0 11-1.414-1.414L10.586 12 5.636 7.05A1 1 0 117.05 5.636L12 10.586z" /></svg>
      </div>
      <h1 className='title'>Payment Cancelled</h1>
      <p className='cancelText'>Your payment was not completed. No charges have been made. You can try again or choose another payment method.</p>
      <div className="actions">
        <Link to="/all-courses" className="btn btn-primary">Try Again</Link>
        <Link to="/" className="btn btn-secondary">Go Back</Link>
      </div>
    </div>
    </div>
  )
}

export default Cancel
