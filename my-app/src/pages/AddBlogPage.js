import { useState } from "react";
import ReactDOM from "react-dom/client";
import NavBar from '../components/NavBar';

function MyForm() {
  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs(values => ({...values, [name]: value}))
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(inputs);
    /*
    app.post("/", async (req, res) => {
        const data = {
            userId: req.body.userId,
            title: req.body.title,
            content: req.body.content,
            interest: req.body.interest,
            country: req.body.country,
            date: req.body.date
        }
    
        const query = "INSERT INTO Program VALUES (?, ?, ?, ?, ?, ?, ?, ?, ? ,? ,?, ?)";
        pool.query(query, Object.values(data), (error) => {
            if(error){
                res.json({status: "failure", reason: error.code});
            } else {
                res.json({status: "success", data: data});
            }
    
        })
    })*/
  }

  return (
    <div>
        <NavBar></NavBar>
        <br></br>
        <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input type="text" name="title" value={inputs.title || ""} onChange={handleChange} />
        <br></br>
        <label>Content:</label>
        <input type="text" name="content" value={inputs.content || ""} onChange={handleChange} />
        <br></br>  
        <label>Interest Area:</label>
        <input type="text" name="interest" value={inputs.interest || ""} onChange={handleChange} />
        <br></br>  
        <label>Country:</label>
        <input type="text" name="country" value={inputs.country || ""} onChange={handleChange} />
        <br></br> 
        <label>Date:</label>
        <input type="text" name="date" value={inputs.date || ""} onChange={handleChange} />
        <br></br>   
        <input type="submit" />
        </form>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<MyForm />);

export default MyForm;