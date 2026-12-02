
import './App.css'
import Header from './Components/Header'
import {Footer} from './Components/Footer'
import Student from './Components/Student'

function App() {

  return (
    <div>
      <Header />
      <h1>Hello React!</h1>
      <p>My React journey starts today.</p>
      <Student name="John Doe" age={20} city="New York" />
      <Student name="Jane Smith" age={22} city="Los Angeles" />
      <Student name="Michael Johnson" age={21} city="Chicago" />
      <Footer />
    </div>
  );

}

export default App;


