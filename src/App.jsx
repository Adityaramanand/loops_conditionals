import logo from './logo.svg';
import './App.css';
import Dashboard from './dashboard';
import Result from './ternaryop'
import WarningMessage from './logicalandop';
import Grade from './switchcase';
import Nestedternary from './nestedternary';
import StudentDashboard from './stdattd';
import ToggleProfileCard from './toggleprofcard';
import Productlist from './prdprice';
import Loopusgfor from './forloop';
import Stdlist from './stdrstsys';
import Passedstudents from './filtteerpass';
import PremiumProducts from './mapfilter';
import UniqueCategories from './setproduct';
import ProductFilter from './setstatefil';
import Profile from './profilemang';
import ProductList from './pdlisttt'

function App() {
  const user = { isLoggedIn: false, role: 'admin' };
  const products = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Shirt", category: "Clothing" },
    { id: 3, name: "Phone", category: "Electronics" },
    { id: 4, name: "Jeans", category: "Clothing" },
    { id: 5, name: "Book", category: "Education" },
  ];
  const students = [
  { id: 1, name: "Alice", marks: 85 },
  { id: 2, name: "Bob", marks: 45 },
  { id: 3, name: "Charlie", marks: 60 }
];
  return (
<>
<Dashboard user={user} />
<Result marks={65} />
<WarningMessage balance={500} name= "" />
<Grade score={85} />
<Nestedternary isLoggedIn={true} isPremium={false} />
<Productlist products={products} />
<ToggleProfileCard />
<StudentDashboard marks={75} attendance={80} />
<Loopusgfor />
<Stdlist students={students} />
<Passedstudents students={students} />
<PremiumProducts products={products} />
<UniqueCategories products={products} />
<ProductFilter products={products} />
<Profile />
<ProductList />
</>
  );
}

export default App;
