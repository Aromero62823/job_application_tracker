import './App.css'
import { useState, useEffect } from 'react'

export default function Dashboard() {
    const [apps, setApps] = useState([])
    const [obj, setObj] = useState({})

    useEffect(() => {
      fetch('/api/getApplications/')
      .then(res => res.json())
      .then(data => {
        setApps(data['apps'])
    })
    }, [])
    

    function editApplication(id, app) {
      document.getElementById('modal').hidden= false
    }

    function hideModal() {
      document.getElementById('modal').hidden = true
    }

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
          <th>Applied?</th>
          <th>Status</th>
          <th>Edit</th>
        </tr>
          {apps.map(e => (
            <tr className='row-data' data-status={e.status}>
              <td>{e.company}</td>
              <td>{e.title}</td>
              <td>{e.date}</td>
              <td>{e.type}</td>
              <td>{e.location}</td>
              <td>{e.applied ? 'Yes' : 'No'}</td>
              <td>{e.status}</td>
              <button onClick={() => {
                editApplication(e.id, e)
                setObj(e)
              }}>Edit</button>
          </tr>
          ))}
      </table>

      <div id='modal' hidden>
        <h3>Modal Edit Form</h3>
        <form>
          <label htmlFor='company'>Company: {obj.company}</label>
          <input id='company' placeholder={obj.company} />

          <label htmlFor="title">Position Title: {obj.title}</label>
          <input type="text" placeholder={obj.title} id="title" />
            
        </form>
        <button onClick={() => hideModal()}>Close</button>
      </div>
    </>
  )
    
}