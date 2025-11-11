import { useEffect, useState, useContext } from "react";
import { Items } from "../state/context";

function Form() {
  const { dataItem, setDataItem } = useContext(Items);

  const [input, setInput] = useState("");

  const kegiatan = (e) => {
    e.preventDefault();

    const value = { nama: input, status: false };
    if (value.nama.trim() !== "") {
      setDataItem((prev) => [...prev, value]);
      setInput("");
    }
  };

  useEffect(() => {
    console.log(dataItem);
  }, [dataItem]);
  return (
    <>
      <div className="flex justify-center ">
        <form action="" onSubmit={kegiatan}>
          <fieldset className="join fieldset gap-0  ">
            <legend className="fieldset-legend text-amber-900">Kegiatan</legend>
            <input
              type="text"
              placeholder="Kegiatan"
              name="kegiatan"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="join-item input rounded-tl-md rounded-bl-md bg-white text-black input-neutral"
            />
            <button
              type="submit"
              className="bg-amber-600 btn rounded-br-md rounded-tr-md text-amber-900 join-item"
            >
              Tambahkan
            </button>
          </fieldset>
        </form>
      </div>
    </>
  );
}

export default Form;
