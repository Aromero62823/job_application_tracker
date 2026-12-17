import './App.css';
import { useEffect, useState } from 'react';

export default function Form() {
    const [applied, setApplied] = useState(true);
    const [company, setCompany] = useState();
    const [title, setTitle] = useState();
    const [date, setDate] = useState();
    const [type, setType] = useState();
    const [location, setLocation] = useState('');
    const [status, setStatus] = useState();

    function getCSRFToken() {
        const match = document.cookie.match(new RegExp('(^| )csrftoken=([^;]+)'));
        return match ? match[2] : '';
    }

    async function sendData(e) {
        e.preventDefault();
        let csrfcookie = getCSRFToken();
        const payload = {company, title, date, type, location, status, applied}
        let response = await fetch('/api/sendApplication/', {
            method: 'POST',
            headers: {
                'Content-Type':'application/json',
                'X-CSRFToken': csrfcookie
            },
            body: JSON.stringify(payload)
        })

        let data = await response.json();


        response.ok ? (alert(data.message), window.location.reload()) : alert('Something went wrong');
    }


    return (
        <>
        <div className='title_block'>
            <h3>Form Page</h3>
            <a href="/">Back to Dashboard</a>
        </div>
        <div className="formContainer">
            <form autoComplete='false' onSubmit={e => sendData(e)}>
                <label htmlFor="i1">Company Name: </label>
                <input type="text" placeholder="Ex. Company123" id="i1" onChange={e => setCompany(e.target.value)} required/>

                <label htmlFor="i2">Position Title: </label>
                <input type="text" placeholder="Ex. Analyst, Engineer, etc." id="i2" onChange={e => setTitle(e.target.value)} required/>

                <label htmlFor="i3">Date: </label>
                <input type="date" id="i3" onChange={e => setDate(e.target.value)} required/>

                <label htmlFor="i4">Type: </label>
                <select id='i4' onChange={e => setType(e.target.value)} required>
                    <option value="">-- Please Select an Option --</option>
                    <option value="Remote">Remote</option>
                    <option value="Onsite">Onsite</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="N/A">N/A</option>
                </select>

                <label htmlFor="i5">Location: </label>
                <input type="text" placeholder="Ex. Los Angeles, California, etc." id="i5" onChange={e => setLocation(e.target.value)} required={false}/>

                <label htmlFor="i6">Applied?: </label>
                <fieldset id='i6'>
                    <input type='radio' id='i6-1' checked={applied === true} onChange={() => setApplied(true)}/>
                    <label htmlFor="i6-1">Yes</label>

                    <input type='radio' id='i6-2'  checked={applied === false} onChange={() => setApplied(false)}/>
                    <label htmlFor='i6-2'>No</label>
                </fieldset>

                <label htmlFor="i7">Status: </label>
                <select id='i7' onChange={e => setStatus(e.target.value)}>
                    <option value=''>-- Please Select an Option --</option>
                    <option value='In Progress'>In Progress</option>
                    <option value='Submitted'>Submitted</option>
                    <option value='Denied'>Denied</option>
                    <option value='Accepted'>Accepted</option>
                    <option value='No Response'>No Response</option>
                </select>

                <input type='submit' id='submitBtn'></input>
            </form>
        </div>
        </>
    )
}