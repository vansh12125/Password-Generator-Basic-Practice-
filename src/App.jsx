import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(5);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_-[]{}/><";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  };

  const saveToClipboard = () => {
    // if (!password) return;
    window.navigator.clipboard.writeText(password);
  };

  useEffect(() => {
    generatePassword();
  }, [length, numAllowed, charAllowed]);

  return (
    <>
      <main>
        <h1>Password Generator</h1>
        <div id="pass-cont">
          <input type="text" value={password} readOnly id="password" />
          <button id="copy" onClick={saveToClipboard}>
            <span>Copy</span>
          </button>
          <button id="refresh" onClick={generatePassword}>
            <img src="public\refresh.png" alt="" />
          </button>
        </div>

        <div className="btns">
          <div>
            <input
              type="range"
              min={5}
              max={20}
              defaultValue={5}
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label>Length: {length}</label>
          </div>
          <div>
            <label class="ios-checkbox purple">
              <input
                type="checkbox"
                checked={numAllowed}
                onChange={() => setNumAllowed((prev) => !prev)}
              />
              <div class="checkbox-wrapper">
                <div class="checkbox-bg"></div>
                <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                  <path
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="3"
                    stroke="currentColor"
                    d="M4 12L10 18L20 6"
                    class="check-path"
                  ></path>
                </svg>
              </div>
            </label>
            <label>Numbers</label>
          </div>
          <div>
            <label class="ios-checkbox purple">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
              />
              <div class="checkbox-wrapper">
                <div class="checkbox-bg"></div>
                <svg fill="none" viewBox="0 0 24 24" class="checkbox-icon">
                  <path
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="3"
                    stroke="currentColor"
                    d="M4 12L10 18L20 6"
                    class="check-path"
                  ></path>
                </svg>
              </div>
            </label>
            <label>Characters</label>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
