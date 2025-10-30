import { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Fade,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import PeopleIcon from '@mui/icons-material/People';

/**
 * Home Page Component
 * Features: User data fetching, search filtering, responsive grid layout
 */
const Home = () => {
  // State management
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch users from API on component mount
   */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
        setFilteredUsers(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch users. Please try again later.');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  /**
   * Filter users based on search term
   */
  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  /**
   * Handle search input change
   */
  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 10 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '400px',
              gap: 3,
            }}
          >
            <CircularProgress
              size={60}
              thickness={4}
              sx={{
                color: 'primary.main',
              }}
            />
            <Typography variant="h6" color="text.secondary">
              Loading amazing people...
            </Typography>
          </Box>
        </Container>
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 10 }}>
          <Box sx={{ mt: 4 }}>
            <Alert severity="error" sx={{ borderRadius: 3 }}>
              {error}
            </Alert>
          </Box>
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />
      
      {/* Main Content */}
      <Container
        maxWidth="lg"
        sx={{
          mt: -6,
          position: 'relative',
          zIndex: 10,
          pb: 6,
        }}
      >
        {/* Search Bar */}
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              mb: 3,
            }}
          >
            <PeopleIcon sx={{ color: 'primary.main', fontSize: '1.5rem' }} />
            <Typography
              variant="h6"
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              {filteredUsers.length} {filteredUsers.length === 1 ? 'Person' : 'People'} Found
            </Typography>
          </Box>
        </motion.div>

        {/* User Cards Grid */}
        <AnimatePresence mode="wait">
          {filteredUsers.length > 0 ? (
            <Grid container spacing={3}>
              {filteredUsers.map((user, index) => (
                <Grid item xs={12} sm={6} md={4} key={user.id}>
                  <UserCard user={user} index={index} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Box
                sx={{
                  textAlign: 'center',
                  py: 8,
                  px: 3,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.secondary',
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  No users found
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    opacity: 0.7,
                  }}
                >
                  Try adjusting your search term
                </Typography>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          mt: 6,
          py: 3,
          textAlign: 'center',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          backgroundColor: 'rgba(255,255,255,0.5)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontSize: '0.9rem',
          }}
        >
          Built By Kanamarlapdi Varun Guptha VTU22117
        </Typography>
      </Box>
    </>
  );
};

export default Home;

