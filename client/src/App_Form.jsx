import './App.css';

export default function Form() {
    
    return (
        <>
        <div className='title_block'>
            <h3>Form Page</h3>
            <a href="/">Back to Dashboard</a>
        </div>
        <div className="formContainer">
            <form autoComplete='false'>
                <label htmlFor="i1">Company Name: </label>
                <input type="text" placeholder="Ex. Company123" id="i1" required/>

                <label htmlFor="i2">Position Title: </label>
                <input type="text" placeholder="Ex. Analyst, Engineer, etc." id="i2" required/>

                <label htmlFor="i3">Date: </label>
                <input type="date" id="i3" required/>

                <label htmlFor="i4">Type: </label>
                <select id='i4' required>
                    <option value="">-- Please Select an Option --</option>
                    <option value="Remote">Remote</option>
                    <option value="Onsite">Onsite</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="N/A">N/A</option>
                </select>

                <label htmlFor="i5">Location: </label>
                <input type="text" placeholder="Ex. Los Angeles, California, etc." id="i5" />

                <label htmlFor="i6">Applied?: </label>
                <fieldset id='i6'>
                    <input type='radio' id='i6-1'/>
                    <label htmlFor="i6-1">Yes</label>

                    <input type='radio' id='i6-2' />
                    <label htmlFor='i6-2'>No</label>
                </fieldset>

                <label htmlFor="i7">Status: </label>
                <select id='i7'>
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