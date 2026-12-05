import AuthForm from '@/app/components/auth-form/auth-form';
import { Box } from '@mui/material';
import React from 'react';

export default function SignUp() {
  return (
    <Box className="flex min-h-dvh justify-center items-center overflow-clip p-0">
      <AuthForm type="sign-up" />
    </Box>
  );
}
