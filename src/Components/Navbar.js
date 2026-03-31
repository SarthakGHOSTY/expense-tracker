import { Link,useLocation, useNavigate } from "react-router";
import "../styles/Navbar.css";
import { useEffect, useState } from "react";
function Navbar(){
    const location=useLocation();
    const[quote,setQuote]= useState(null);
    const[isModalOpen,setIsModalOpen]=useState(false);
    const navigate=useNavigate();
   const quotes = [
    '"Do not save what is left after spending, but spend what is left after saving." — Warren Buffett',
    '"Financial peace isn\'t the acquisition of stuff. It\'s learning to live on less than you make." — Dave Ramsey',
    '"Beware of little expenses. A small leak will sink a great ship." — Benjamin Franklin',
    '"The stock market is filled with individuals who know the price of everything, but the value of nothing." — Philip Fisher',
    '"It\'s not how much money you make, but how much money you keep." — Robert Kiyosaki',
    '"An investment in knowledge pays the best interest." — Benjamin Franklin',
    '"Money is a terrible master but an excellent servant." — P.T. Barnum',
    '"The habit of saving is itself an education." — T.T. Munger',
    '"Never spend your money before you have it." — Thomas Jefferson',
    '"A budget is telling your money where to go instead of wondering where it went." — John Maxwell',
];

const fetchQuote = async () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
    setIsModalOpen(true);
}

    function handleReset(){
        localStorage.clear();
        navigate("/");
    }


    return(
        <nav className="navbar">
            <h1 className="logo">Expense Tracker</h1>
            <ul className="nav-links">
                <li className={location.pathname==="/"?"active":""}>
                    <Link to={'/'}>📊 Dashboard</Link>
                </li>
                <li className={location.pathname==="/transaction"?"active":""}>
                    <Link to={'/transaction'}>🧾 Transaction</Link>
                </li>
                <li className={location.pathname==="/reports"?"active":""}>
                    <Link to={'/reports'}>⏳ Reports</Link>
                </li>
                <li>
                    <div className="quote-btn" onClick={fetchQuote}>💡 Get Quote</div>
                </li>
                <li>
                    <div className="reset-btn" onClick={handleReset}>🔁 Reset</div>
                </li>
            </ul>
            {
                isModalOpen &&(
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <p>{quote}</p>
                            <button className="cls-btn" onClick={()=>setIsModalOpen(false)}>Close</button>
                        </div>
                    </div>
                )
            }
        </nav>
    );
}

export default Navbar;