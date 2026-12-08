import { Box, Container } from '@mui/material';
import ProductCard from '../components/product-card/product-card';
import ProductsData from '../products/product.mock.json';
export default function Home() {
  return (
    <Container className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 justify-center col-span-full gap-2 p-4 mt-6">
      <ProductCard
        id={ProductsData[1].id}
        description={ProductsData[1].description}
        title={ProductsData[1].title}
        imageUrl={ProductsData[1].imageUrl}
        price={ProductsData[1].price}
      />

      <ProductCard
        id={ProductsData[2].id}
        description={ProductsData[2].description}
        title={ProductsData[2].title}
        imageUrl={ProductsData[2].imageUrl}
        price={ProductsData[2].price}
      />
    </Container>
  );
}
