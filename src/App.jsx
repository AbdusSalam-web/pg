import { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [range, setRange] = useState(6);

  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

    for (let i = 0; i < range; i++) {
      let charA = Math.floor(Math.random() * str.length );
      pass += str.charAt(charA);
    }
    setPassword(pass);
    console.log(pass);
  }, [range, numberAllowed, characterAllowed, setPassword]);
  const handleCopyPassword = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  };
  useEffect(() => {
    passwordGenerator();
  }, [numberAllowed, range, characterAllowed, passwordGenerator]);

  return (
    <>
      <div>
        <h1>Password Generator</h1>
        <div className=" flex items-center space-x-5 justify-center ">
          <input
            type="text"
            name="pass"
            id="pass"
            value={password}
            // onChange={(e) => setPassword(e.target.value)}
            className=" border rounded-[8px]  "
            readOnly
            ref={passwordRef}
          />
          <button className=" button " onClick={handleCopyPassword}>
            Copy
          </button>
        </div>
        <div>
          <form action="" className=" flex align-items-center ">
            <div className=" flex items-center space-x-5 ">
              <div className=" flex items-center  ">
                <input
                  type="range"
                  name="range"
                  id="range"
                  min={6}
                  max={12}
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                />
                <label htmlFor="range">Range :{range}</label>
              </div>
              <div>
                <input
                  type="checkbox"
                  name="num"
                  id="num"
                  checked={numberAllowed}
                  onClick={() => setNumberAllowed((prev) => !prev)}
                />
                <label htmlFor="num">Number</label>
              </div>
              <div>
                <input
                  type="checkbox"
                  name="char"
                  id="char"
                  checked={characterAllowed}
                  onClick={() => setCharacterAllowed((prev) => !prev)}
                />
                <label htmlFor="char">Character</label>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default App;
