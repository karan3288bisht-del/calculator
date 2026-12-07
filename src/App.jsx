import style from "./component/App.module.css";
import Display from "./component/display";
import Button from "./component/button";

function App() {
  return (
    <div classnameName={style.calculator}>
      <Display></Display>

      <Button></Button>
    </div>
  );
}

export default App;
