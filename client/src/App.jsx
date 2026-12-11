import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './DashBoard'
import App_Form from './App_Form'

export default function App() {

  return (
    <>
    <title>Job Application Tracker</title>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/submitForm/' element={<App_Form />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

