import { CircularProgress, Container } from '@mui/material';
import React from 'react';

export default function FallbackLoader() {
  return (
    <Container className="w-full h-dvh flex justify-center items-center">
      <CircularProgress
        role="progressbar"
        aria-label="Circular Progressbar"
        className="text-primary"
      />
    </Container>
  );
}
