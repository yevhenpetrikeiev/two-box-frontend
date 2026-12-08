import Navbar from '@/app/components/navbar/navbar';
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Container,
  Rating,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import React, { Suspense } from 'react';
import type { Product } from './product-page.type';
import productsData from '../product.mock.json';
import FallbackLoader from '@/app/components/fallback-loader/fallback-loader';

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<FallbackLoader />}>
      <ProductPage params={params} />
    </Suspense>
  );
}

async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const product: Product = productsData[id as keyof typeof productsData];
  return (
    <Container>
      <Box className="flex flex-col gap-4 p-4">
        <Box className="flex flex-col md:flex-row gap-4 justify-center">
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={600}
            height={600}
            className="w-full max-w-150 h-auto object-contain"
            loading="eager"
          />
        </Box>
        <Box className="flex flex-col gap-2 p-4">
          <Typography className="text-2xl font-bold mb-auto">
            {product.title}
          </Typography>
          <Typography className="text-lg font-semibold text-gray-600">
            {id}
          </Typography>
          <Typography>{product.description}</Typography>
        </Box>
      </Box>
      <Box className="flex justify-start gap-4 items-center p-4 bg-primary text-white rounded-md">
        <Avatar
          className="bg-white text-gray-400"
          src={product.seller.pfpUrl}
          alt={product.seller.name}
        />
        <Box className="flex flex-col">
          <Typography className="text-lg font-bold">
            {product.seller.name}
          </Typography>
          <Rating
            className="text-white [&_.MuiRating-iconEmpty]:text-white"
            value={product.seller.rating}
            readOnly
          />
        </Box>
      </Box>
      <Box className="md:flex justify-between items-center">
        <Button variant="contained" className="bg-primary mt-4 w-full md:w-60">
          Add To Cart
        </Button>
        <Rating className="text-primary" />
      </Box>
    </Container>
  );
}
