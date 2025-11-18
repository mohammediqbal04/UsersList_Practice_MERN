import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const Dashboard = () => {
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };

  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  //  Fetch users from DB
  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users/userDetails', {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      console.log('res.data?.data----', res.data?.data);
      setUsers(res.data?.data || []);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  //  Open edit modal
  const handleOpen = (user) => {
    setName(user.username || '');
    setEmail(user.email || '');
    setSelectedUserId(user._id || null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedUserId(null);
  };

  //  Update user info
  const handleSubmit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/updateUser/${selectedUserId}`,
        { username: name, email: email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      console.log('User updated successfully');
      await fetchUsers();
      handleClose();
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  //  Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  //  Toggle block/unblock
  const handleToggle = async (userId, currentStatus) => {
    const newStatus = !currentStatus; // true → false, false → true
    try {
      await axios.put(
        `http://localhost:5000/api/users/updateBlockStatus/${userId}`,
        { isBlocked: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      console.log(`User ${newStatus ? 'blocked' : 'unblocked'} successfully`);
      await fetchUsers(); // Refresh list after update
    } catch (err) {
      console.error('Error updating block status:', err);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center p-20'>
      <div>
        <button
          className='border p-2 w-20 cursor-pointer'
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <h1 className='text-3xl font-bold mt-5'>Welcome to the Dashboard</h1>

      <div className='mt-4'>
        <h2 className='text-xl mb-2'>Users Details:</h2>

        {users.length > 0 ? (
          <ul>
            {users.map((u, idx) => (
              <li key={u._id || idx} className='mb-3 border-b pb-2'>
                <p>Username: {u.username || '—'}</p>
                <p>Email: {u.email || '—'}</p>

                <div className='flex gap-2 mt-2'>
                  <Button onClick={() => handleOpen(u)}>Edit Details</Button>

                  <button
                    onClick={() => handleToggle(u._id, u.isBlocked)}
                    className={`border p-2 ${
                      u.isBlocked ? 'bg-green-300' : 'bg-red-300'
                    }`}
                  >
                    {u.isBlocked ? 'UNBLOCK' : 'BLOCK'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No user data available.</p>
        )}
      </div>

      {/* Modal for Editing */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box sx={style}>
          <Typography id='modal-modal-title' variant='h6' component='h2'>
            Edit User Details
          </Typography>
          <Typography id='modal-modal-description' sx={{ mt: 2 }}>
            <input
              type='text'
              placeholder='Username'
              className='border p-2 w-full mb-3'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type='email'
              placeholder='Email'
              className='border p-2 w-full mb-3'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button onClick={handleSubmit}>Save Changes</Button>
          </Typography>
        </Box>
      </Modal>
    </div>
  );
};

export default Dashboard;
