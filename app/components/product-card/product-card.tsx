import { Box, Button, Card, Typography } from '@mui/material';
import React from 'react';
import { ProductCardProps } from './product-card.type';
import Image from 'next/image';

export default function ProductCard(props: ProductCardProps) {
  return (
    <Card className="w-dvh p-4 flex flex-col items-center justify-center gap-2 border-gray-400">
      <Image src={props.imageUrl} alt={props.title} width={300} height={300} />
      <Typography className="text-lg font-bold mt-2">{props.title}</Typography>
      <Typography className="text-gray-600 mt-1">
        {props.description}
      </Typography>
      <Box className="w-full flex justify-between">
        <Typography className="text-primary font-semibold mt-2">
          ${props.price.toFixed(2)}
        </Typography>
        <Button variant="contained" color="primary">
          See More
        </Button>
      </Box>
    </Card>
  );
}
