
import './App.css';

function App() {
  return (
    <div className='container'>
      <div className='card'>
        <Avatar />
        <About />
        <CharactersList />

      </div>
    </div>


  );
}

// components have to be in pascal case 
// every component function must return JSX (single element only)
function Avatar() {
  return (
    <img src="Unknown.jpeg" alt="Marvel"></img>
  )
}
function About() {
  return (
    <div className='About'>
      <h3>
        MARVEL
      </h3>
      <p>The Marvel Cinematic Universe (MCU) is an American media franchise and shared universe centered on a series of superhero films produced by Marvel Studios.</p>
    </div>
  );

}
function CharactersListDemo() {
  let name = ["IronMan", "Dr Strange", "Thor"]
  return (
    // these props form an object at the receiving side 
    <ul>
      <Characters char="IronMan" />
      <Characters char="Dr Strange" />
      <Characters char="Thor" />
    </ul>
  )

  
}
function CharactersList() {
    let name = ["IronMan", "Dr Strange", "Thor"]

    return (
      <ul>
        {name.map((elem) => (
          <Characters char={elem} key={elem} />
        ))}
      </ul>
    )
  }
// props are paramnaters  passed from parent to child - they are immutable at child level
function Characters(props) {
  return (
    <li>
      {props.char}
    </li>

  )
}

export default App;
