import {useState} from 'react';

function App() {

  const [snapshot, setSnapshot] = useState([-1, -1, -1, -1, -1, -1, -1, -1, -1]);
  const [turn, setTurn] = useState(1);
  const [marked, setMarked] = useState(new Set());
  const [winnerText, setWinnerText] = useState("Game Over!");



function Check(snapshot) {
      for(var i = 0; i < 7; i++)
        {
        const a = snapshot[i];
        const b = snapshot[i + 1];
        const c = snapshot[i + 2];

        if (a === -1 || b === -1 || c === -1 ) {
          i = i+2;
          continue;
        }
        else if (a === b && b === c){
          setWinnerText (a === 1 ? "X Won The Game" : "O Won The Game!");
          return;
        }
        else {
          i = i+2;
          continue;
        }
      }
      for(var j = 0; j < 3; j++){
        const a = snapshot[j];
        const b = snapshot[j + 3];
        const c = snapshot[j + 6];

        if (a === -1 || b === -1 || c === -1 ) {
          continue;
        }
        else if(a === b && b === c){
          setWinnerText(a === 1 ? "X Won The Game!" : "O Won The Game!");
          return;
        }
        else {
          continue;
        }
      }
      var jump = 4;
      for(var k = 0; k < 3; k++){
        const a = snapshot[k];
        const b = snapshot[k + jump];
        const c = snapshot[k + 2*jump];
        if (a === -1 || b === -1 || c === -1 ) {
          k++;
          jump = 2;
          continue;
        }
        else if (a === b && b === c){
          setWinnerText (a === 1 ? "X Won The Game" : "O Won The Game!");
          return;
        }
        else {
          k++;
          jump = 2;
          continue;
        };
      }

    }


  
  function handleClicks(event) {
      if (winnerText !== "Game Over!") {
        return;
      }
      const firedButton = event.target.id;
      if (marked.has(firedButton)){
        return;
      }
      setSnapshot(prev => {
        const newArray = [...prev];
        newArray[firedButton] = turn;
        Check(newArray);
        return newArray; 
      });
      setTurn(prev => 
          {
            const next = prev === 1 ? 0 : 1;
            return next;
          });
      setMarked(
        prev => {
          const newSet = new Set(prev);
          newSet.add(firedButton);
          return newSet;
        }
      );
        

    };
     
  var id = -1;
  const buttonGrids= snapshot.map(element => {
        id++;
        var value = "";
        if (element === 0) {
        value = "O";
        }
        else if (element === 1) {
          value = "X";
        }
      return <button id={id} onClick={handleClicks}>
          {value}
        </button>
    });

  return (
    <div>
    <h1>{(winnerText !== "Game Over!"||marked.size === 9) ? `${winnerText}` : `${turn===1?"X":"O"}'s turn!`}</h1>

    <div className="container">
    {buttonGrids}
    </div>
    </div>
  );
}

export default App;
