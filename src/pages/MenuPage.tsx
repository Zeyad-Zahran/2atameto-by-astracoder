import MenuSection from '../components/MenuSection';
import type { MenuItem } from '../data/menu';

export default function MenuPage({ onAdd }: { onAdd: (item: MenuItem) => void }) {
  return <MenuSection onAdd={onAdd} />;
}