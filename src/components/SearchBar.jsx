import { TextField, InputAdornment, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { motion } from 'framer-motion';

/**
 * SearchBar Component
 * Features: Glassmorphism design, smooth animations, real-time filtering
 * @param {string} searchTerm - Current search value
 * @param {function} onSearchChange - Callback function when search changes
 */
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mb: 4,
        }}
      >
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{
                    color: 'primary.main',
                    fontSize: '1.5rem',
                  }}
                />
              </InputAdornment>
            ),
          }}
          sx={{
            maxWidth: '600px',
            '& .MuiOutlinedInput-root': {
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.15)',
              },
              '&.Mui-focused': {
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 32px rgba(99, 102, 241, 0.2)',
              },
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(99, 102, 241, 0.2)',
              borderWidth: '2px',
            },
            '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(99, 102, 241, 0.4)',
            },
            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'primary.main',
            },
          }}
        />
      </Box>
    </motion.div>
  );
};

export default SearchBar;

