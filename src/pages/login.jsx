import {useState} from 'react';
function Login() {
    const [adminname, setAdminname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [apartmentname, setApartmentname] = useState('');
    const [totalblocks, setTotalblocks] = useState('');
    const [totalflats, setTotalflats] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Admin Name:', adminname);
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Apartment Name:', apartmentname);
        console.log('Total Blocks:', totalblocks);
        console.log('Total Flats:', totalflats);
    }
  return (
    <form onSubmit={handleSubmit}>
    <h1>Login</h1> <br />
    <label>Admin Name:</label>
    <input type="text" required placeholder="Enter your adminname" value={adminname} onChange={(e) => setAdminname(e.target.value)} />
    <br />
    <br />  
    <label>Email:</label>
    <input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
    <br />
    <br />  
    <label>Password:</label>
    <input type="password" required placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
    <br />
    <br />
    <label>Apartment Name:</label>
    <input type="text" required placeholder="Enter your apartment name" value={apartmentname} onChange={(e) => setApartmentname(e.target.value)} />
    <br />
    <br />
    <label>Total Blocks:</label>
    <input type="number" required placeholder="Enter total blocks" value={totalblocks} onChange={(e) => setTotalblocks(e.target.value)} />
    <br />
    <br />
    <label>Total Flats:</label>
    <input type="number" required placeholder="Enter total flats" value={totalflats} onChange={(e) => setTotalflats(e.target.value)} />
    <br />
    <br />
    <button type="submit">Login</button>
      </form>
  )
} 
export default Login;

    