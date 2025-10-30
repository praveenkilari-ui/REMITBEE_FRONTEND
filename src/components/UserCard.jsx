import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LanguageIcon from '@mui/icons-material/Language';
import BusinessIcon from '@mui/icons-material/Business';

/**
 * UserCard Component
 * Features: Glassmorphism design, hover animations, user information display
 * @param {object} user - User data object
 * @param {number} index - Card index for staggered animation
 */
const UserCard = ({ user, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 20px 60px rgba(99, 102, 241, 0.25)',
            transform: 'translateY(-4px)',
            '& .avatar': {
              transform: 'scale(1.1) rotate(5deg)',
            },
            '& .gradient-overlay': {
              opacity: 1,
            },
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          },
        }}
      >
        {/* Gradient overlay on hover */}
        <Box
          className="gradient-overlay"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }}
        />

        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: 3,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Avatar
              className="avatar"
              src={`https://i.pravatar.cc/150?img=${user.id}`}
              alt={user.name}
              sx={{
                width: 100,
                height: 100,
                mb: 2,
                border: '4px solid white',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease',
              }}
            />
          </motion.div>

          {/* User Name */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              mb: 0.5,
              textAlign: 'center',
            }}
          >
            {user.name}
          </Typography>

          {/* Username */}
          <Chip
            label={`@${user.username}`}
            size="small"
            sx={{
              mb: 2,
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              color: 'primary.main',
              fontWeight: 500,
              fontSize: '0.75rem',
            }}
          />

          {/* Contact Information */}
          <Box sx={{ width: '100%', mt: 'auto' }}>
            {/* Email */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 1.5,
                padding: '8px 12px',
                borderRadius: 2,
                backgroundColor: 'rgba(99, 102, 241, 0.05)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                },
              }}
            >
              <EmailIcon sx={{ fontSize: '1.1rem', color: 'primary.main' }} />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {user.email}
              </Typography>
            </Box>

            {/* Phone */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 1.5,
                padding: '8px 12px',
                borderRadius: 2,
                backgroundColor: 'rgba(236, 72, 153, 0.05)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(236, 72, 153, 0.1)',
                },
              }}
            >
              <PhoneIcon sx={{ fontSize: '1.1rem', color: 'secondary.main' }} />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                }}
              >
                {user.phone.split(' ')[0]}
              </Typography>
            </Box>

            {/* Company */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 1.5,
                padding: '8px 12px',
                borderRadius: 2,
                backgroundColor: 'rgba(16, 185, 129, 0.05)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                },
              }}
            >
              <BusinessIcon sx={{ fontSize: '1.1rem', color: 'success.main' }} />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.85rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {user.company.name}
              </Typography>
            </Box>

            {/* Website */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mt: 2,
              }}
            >
              <Tooltip title={`Visit ${user.website}`} arrow>
                <IconButton
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: 'info.main',
                    '&:hover': {
                      backgroundColor: 'rgba(59, 130, 246, 0.2)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                  onClick={() => window.open(`https://${user.website}`, '_blank')}
                >
                  <LanguageIcon sx={{ fontSize: '1.2rem' }} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default UserCard;

