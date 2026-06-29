import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const categories = ["Books", "Sports", "Electronics"];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (categories.includes(name.trim())) {
      setError(true);
      setSuccess(false);
    } else {
      setSuccess(true);
      setError(false);
    }
  };

  return (
    <>
      <style>{`
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:Arial,Helvetica,sans-serif;
      }

      body{
        background:#f4f6f9;
      }

      .navbar{
        background:#232f3e;
        color:white;
        height:60px;
        display:flex;
        justify-content:space-between;
        align-items:center;
        padding:0 40px;
      }

      .logo{
        font-size:22px;
        font-weight:bold;
      }

      .navlinks{
        display:flex;
        gap:30px;
      }

      .navlinks a{
        color:white;
        text-decoration:none;
      }

      .user{
        background:#555;
        width:35px;
        height:35px;
        border-radius:50%;
        display:flex;
        justify-content:center;
        align-items:center;
      }

      .container{
        width:70%;
        margin:40px auto;
      }

      h1{
        font-size:38px;
        margin-bottom:10px;
      }

      .subtitle{
        color:#777;
        margin-bottom:40px;
      }

      .card{
        background:white;
        padding:30px;
        border-radius:8px;
        box-shadow:0 0 8px rgba(0,0,0,.08);
      }

      label{
        display:block;
        margin-bottom:10px;
        font-weight:bold;
      }

      input{
        width:100%;
        padding:14px;
        border:1px solid #ccc;
        border-radius:5px;
        margin-bottom:20px;
        font-size:16px;
      }

      button{
        background:#0d6efd;
        color:white;
        border:none;
        padding:12px 22px;
        border-radius:5px;
        cursor:pointer;
        font-size:16px;
      }

      button:hover{
        background:#0b5ed7;
      }

      .success{
        margin-top:25px;
        background:#d1e7dd;
        color:#0f5132;
        padding:18px;
        border-radius:6px;
        border:1px solid #badbcc;
      }

      .error{
        margin-top:20px;
        background:#f8d7da;
        color:#842029;
        padding:18px;
        border-radius:6px;
        border:1px solid #f5c2c7;
      }

      .back{
        display:inline-block;
        margin-top:30px;
        text-decoration:none;
        color:#0d6efd;
        font-weight:bold;
      }

      @media(max-width:768px){

        .container{
          width:95%;
        }

        .navbar{
          flex-direction:column;
          height:auto;
          padding:20px;
          gap:10px;
        }

        .navlinks{
          gap:15px;
        }

      }

      `}</style>

      <nav className="navbar">
        <div className="logo">🛍 MyStore</div>

        <div className="navlinks">
          <a href="#">Dashboard</a>
          <a href="#">Orders</a>
          <a href="#">Products</a>
          <a href="#">Categories</a>
        </div>

        <div className="user">A</div>
      </nav>

      <div className="container">
        <h1>Add a New Category</h1>

        <p className="subtitle">
          G'day Admin, ready to add a new category?
        </p>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <label>Category Name</label>

            <input
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button>Create Category</button>
          </form>
        </div>

        {success && (
          <div className="success">
            ✅ <strong>{name}</strong> is created.
          </div>
        )}

        {error && (
          <div className="error">
            ❌ Category should be unique.
          </div>
        )}

        <a className="back" href="#">
          ← Back to Dashboard
        </a>
      </div>
    </>
  );
}

export default App;