import { useState, useCallback, useEffect, useRef } from 'react';

function App() {
  const [length, setlength] = useState(6);
  const [num, setnum] = useState(false);
  const [char, setchar] = useState(false);
  const [password, setpassword] = useState('');

  const GenPassword = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (num) {
      str += '0123456789';
    }
    if (char) {
      str += '!@#$%^&*(){}[]~';
    }
    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setpassword(pass);
  }, [length, num, char]);

  const passwordRef = useRef(null);

  useEffect(() => {
    GenPassword();
  }, [length, num, char, GenPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    if (passwordRef.current) {
      passwordRef.current.select();
      passwordRef.current.setSelectionRange(0, password.length);
      window.navigator.clipboard.writeText(password);
    }
  }, [password]);

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        <p className="text-white text-center my-3">Password Generator</p>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white text-gray-600 selection:bg-[#777777a5]"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="cursor-pointer outline-none hover:bg-blue-800 active:bg-blue-900 bg-blue-700 text-white px-3 shrink-0"
          >
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={12}
              value={length}
              className="cursor-pointer accent-blue-500"
              onChange={(e) => setlength(Number(e.target.value))}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={num}
              className="accent-blue-500"
              id="numberInput"
              onChange={() => {
                setnum((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={char}
              id="characterInput"
              className="accent-blue-500"
              onChange={() => {
                setchar((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;