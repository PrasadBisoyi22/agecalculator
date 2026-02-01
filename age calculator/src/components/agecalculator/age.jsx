import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHistory } from "@fortawesome/free-solid-svg-icons";
import "./age.css";
//import CountryList from "./countrylist.jsx";

function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [mode, setMode] = useState("ymd");
  const [result, setResult] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [country, setCountry] = useState("India");
  const [dobError, setDobError] = useState("");
  const [toDateError, setToDateError] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const storedHistory = localStorage.getItem('ageCalculatorHistory');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const calculateAge = () => {
    setDobError("");
    setToDateError("");

    if (!dob) {
      setDobError("Please select a date of birth.");
      return;
    }

    const birth = new Date(dob);
    const end = toDate ? new Date(toDate) : new Date();

    if (isNaN(birth.getTime())) {
      setDobError("Invalid date of birth.");
      return;
    }

    if (toDate && isNaN(end.getTime())) {
      setToDateError("Invalid till date.");
      return;
    }

    let diff = end - birth;

    if (diff < 0) {
      setToDateError("Till date must be after date of birth.");
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);

    let years = end.getFullYear() - birth.getFullYear();
    let months = end.getMonth() - birth.getMonth();
    let d = end.getDate() - birth.getDate();

    if (d < 0) {
      months--;
      d += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const newResult = {
      years,
      months,
      days: d,
      totalDays: days,
      totalWeeks: weeks,
    };
    setResult(newResult);
    setShowModal(true);

    const historyEntry = {
      dob,
      toDate,
      mode,
      result: newResult,
      timestamp: new Date().toISOString(),
    };
    const updatedHistory = [historyEntry, ...history].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('ageCalculatorHistory', JSON.stringify(updatedHistory));
  };

  return (
    <div className="container">
      <div className="card">
        <FontAwesomeIcon icon={faHistory} className="history-icon" onClick={() => setShowHistory(!showHistory)} />
        <h1>Age Calculator</h1>

        <label>Date of Birth</label>
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        {dobError && <div className="error">{dobError}</div>}

        <label>Calculate Till</label>
        <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        {toDateError && <div className="error">{toDateError}</div>}

        {/* <label>Region</label>
        <CountryList value={country} onChange={(e) => setCountry(e.target.value)} /> */}

        <label>Display Mode</label>
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="ymd">YY Years MM Months DD Days</option>
          <option value="md">MM Months DD Days</option>
          <option value="d">Total Days</option>
          <option value="w">Total Weeks</option>
        </select>

        <button onClick={calculateAge}>Calculate</button>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>🎉 Congratulations! 🥳🎉</h2>
              <p>Your age calculation is ready!</p>
              <div className="result">
                {mode === "ymd" && (
                  <p>
                    {result.years} Years {result.months} Months {result.days} Days
                  </p>
                )}
                {mode === "md" && (
                  <p>
                    {result.years * 12 + result.months} Months {result.days} Days
                  </p>
                )}
                {mode === "d" && <p>{result.totalDays} Days</p>}
                {mode === "w" && <p>{result.totalWeeks} Weeks</p>}
              </div>
              <div className="modal-buttons">
                <button onClick={() => setShowModal(false)}>OK</button>
                <button onClick={() => setShowModal(false)}>Thank you</button>
              </div>
            </div>
          </div>
        )}
      </div>
      {showHistory && (
        <div className="history-section">
          <h2>Calculation History</h2>
          {history.length === 0 ? (
            <p>No history yet.</p>
          ) : (
            history.map((entry, index) => (
              <div key={index} className="history-item">
                <p><strong>DOB:</strong> {entry.dob}</p>
                <p><strong>Till:</strong> {entry.toDate}</p>
                <p><strong>Mode:</strong> {entry.mode}</p>
                <p><strong>Result:</strong> 
                  {entry.mode === "ymd" && `${entry.result.years} Years ${entry.result.months} Months ${entry.result.days} Days`}
                  {entry.mode === "md" && `${entry.result.years * 12 + entry.result.months} Months ${entry.result.days} Days`}
                  {entry.mode === "d" && `${entry.result.totalDays} Days`}
                  {entry.mode === "w" && `${entry.result.totalWeeks} Weeks`}
                </p>
                <p><strong>Calculated at:</strong> {new Date(entry.timestamp).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AgeCalculator;
