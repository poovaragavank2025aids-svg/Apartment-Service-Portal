import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
function Login() {
   // const [adminname, setAdminname] = useState('');
    //const [email, setEmail] = useState('');
    //const [password, setPassword] = useState('');
    //const [apartmentname, setApartmentname] = useState('');
    //const [totalblocks, setTotalblocks] = useState('');
    //const [totalflats, setTotalflats] = useState('');
    //const handleSubmit = (e) => {
      const navigate = useNavigate();
      const[formdata, setFormdata] = useState({
        adminname: '',
        email: '',
        password: '',
        apartmentname: '',
        totalblocks: '',
        totalflats: ''
      });
      function handleChange(e) {
        e.preventDefault();
        setFormdata({
          ...formdata,
          [e.target.name]: e.target.value
        });
      }
      const handleSubmit = (e) => {

        e.preventDefault();
       console.log(formdata);
        navigate('/dashboard', { state: formdata });
    }
  return (
    <form onSubmit={handleSubmit}>
    <h1>Login</h1> <br />
    <label>Admin Name:</label>
    <input type="text" required placeholder="Enter your adminname" name="adminname" onChange={handleChange} />
    <br />
    <br />  
    <label>Email:</label>
    <input type="email" required placeholder="Enter your email" name="email" onChange={handleChange} />
    <br />
    <br />  
    <label>Password:</label>
    <input type="password" required placeholder="Enter your password" name="password" onChange={handleChange} />
    <br />
    <br />
    <label>Apartment Name:</label>
    <input type="text" required placeholder="Enter your apartment name" name="apartmentname" onChange={handleChange} />
    <br />
    <br />
    <label>Total Blocks:</label>
    <input type="number" required placeholder="Enter total blocks" name="totalblocks" onChange={handleChange} />
    <br />
    <br />
    <label>Total Flats:</label>
    <input type="number" required placeholder="Enter total flats" name="totalflats" onChange={handleChange} />
    <br />
    <br />
    <button type="submit">Login</button>
      </form>
  )
} 
export default Login;

    