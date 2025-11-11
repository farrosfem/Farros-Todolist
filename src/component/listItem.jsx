import { useContext } from "react";
import { Items } from "../state/context";

function ListItem() {
  const { dataItem, setDataItem } = useContext(Items);

  const changeStatus = (index) => {
    setDataItem((prev) =>
      prev.map((Items, i) =>
        i === index ? { ...Items, status: !Items.status } : Items
      )
    );
  };

  const hapusItem = (hapus) => {
    setDataItem((prev) => {
      return prev.filter((_, i) => {
        return i !== hapus;
      });
    });
  };

  return (
    <>
      <div className="min-w-screen bg-white px-10 py-5 mt-10 min-h-[50vh] grid grid-cols-6 gap-5 ">
        {dataItem.map((listNama, index) => (
          <div key={index}>
            <label htmlFor="" className="flex gap-2 items-center">
              <input
                type="checkbox"
                className="checkbox-primary checkbox h-4 w-4"
                checked={listNama.status}
                onChange={() => changeStatus(index)}
              />
              <p>{listNama.nama}</p>
              <p className="text-red-500" onClick={() => hapusItem(index)}>
                X
              </p>
            </label>
          </div>
        ))}
      </div>
    </>
  );
}

export default ListItem;
