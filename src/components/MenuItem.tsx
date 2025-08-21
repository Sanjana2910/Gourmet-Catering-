import type { MenuItem as MenuItemType } from "../types/menu";
interface MenuItemProps {
  item: MenuItemType;
}

function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="mb-6">
      <h4
        className="text-lg font-normal"
        style={{
          fontFamily: '"Times New Roman", Georgia, serif',
          letterSpacing: "5px",
        }}
      >
        {item.title}
      </h4>
      <p className="text-gray-600 text-base">{item.description} {item.price}</p>
    </div>
  );
}

export default MenuItem;
