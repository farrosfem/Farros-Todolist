import { useContext } from "react";
import { Items } from "../state/context";

function Footer() {
  const { dataItem } = useContext(Items);

  const selesai = () => {
    return dataItem.filter((item) => item.status === true);
  };

  return (
    <>
      <div className="flex justify-center items-center mt-14 text-amber-900">
        <p>{`Jumlah kegiatan ${selesai().length} selesai dari ${
          dataItem.length
        } kegiatan`}</p>
      </div>
    </>
  );
}

export default Footer;
