import Judul from "./component/judul";
import Form from "./component/form.";
import ListItem from "./component/listItem";
import Footer from "./component/footer";
import { DataItems } from "./state/itemContext";

function App() {
  return (
    <>
      <DataItems>
        <Judul />
        <Form />
        <ListItem />
        <Footer />
      </DataItems>
    </>
  );
}

export default App;
