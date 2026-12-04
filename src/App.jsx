import girl from "./assets/girl.jpg"
import "./App.css"
function App(){
  return(
    <div className="profile">
      <img src={girl} alt="profile"></img>
      <h1>Jusaira Farhana</h1>
      <p>react beginner</p>
      <button>Contact Me</button>
    </div>
  );

}
export default App;