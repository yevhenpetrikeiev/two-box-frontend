'use client';
import { Box, Button, Card, Typography } from '@mui/material';
import { ProductCardProps } from './product-card.type';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard(props: ProductCardProps) {
  return (
    <Card className="p-4 flex flex-col items-center justify-around gap-2 border-gray-400">
      <Box className="h-full w-full">
        <Image
          src={props.imageUrl}
          alt={props.title}
          width={300}
          height={300}
          className="w-full h-full object-contain"
          loading="eager"
        />
      </Box>
      <Box className="">
        <Link href={`/products/${props.id}`} className="text-lg font-bold mt-2">
          {props.title} {props.id}
        </Link>
        <Typography className="max-h-20 line-clamp-3 text-gray-600 mt-1 ">
          {props.description}
        </Typography>
      </Box>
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
