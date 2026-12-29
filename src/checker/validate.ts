import { readData } from '../core/data.ts';

try {
  const { offers, gone } = readData();
  console.log(`${offers.length} offers and ${gone.length} retired offers are valid.`);
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}
