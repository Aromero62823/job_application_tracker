import './App.css'
import { useState, useEffect } from 'react'

export default function Dashboard() {
    const [apps, setApps] = useState()
    
    useEffect(() => {
    fetch('/api/getApplications/')
    .then(res => res.json())
    .then(data => setApps(data['message']))
    }, [])
    
    return (
    <>
    <div className='title_block'>
      <h3>Welcome to the Job Application Tracker</h3>
      <div>
        <a href='/submitForm/'>Submit a new Application</a>
      </div>
    </div>
      <br />
      <table>
        <tr>
          <th>Company Name</th>
          <th>Title</th>
          <th>Date</th>
          <th>Type</th>
          <th>Location</th>
          <th>Location</th>
          <th>Applied?</th>
          <th>Status</th>
          <th>Edit</th>
        </tr>
        <tr>
          {/* <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <button>Edit</button> */}
        </tr>
      </table>
    </>
  )
    
}