let track = {};
let emojis = ["🐵", "🦍", "🐅", "🦖", "🦄", "💻", "📱", "💡"];
let grid = document.querySelector("main");
//keeping time and moves record
let startTime=new Date();
let totalMoves = 0;
let totalSolved = 0;

function addTiles() {
  grid.innerHTML = "";
  for (let i = 1; i <= 16; i++) {
    let tile = document.createElement("div");
    tile.className = "  tile card w-max-content h-20 perspective";

    tile.innerHTML = `<div class="card-inner relative w-full h-full transition-transform duration-500 transform-style-3d">
                <!-- Front side -->
                <div class="card-front absolute w-full h-full backface-hidden">
                    <img src="./emojis/questionMarkIMG.png" class="w-full h-full"  alt="questionmark">
                </div>
               
            </div>`;
    let emoji = document.createElement("h2");

    if (i > 8) {
      tile.dataset.key = i - 8;
      emoji.innerText = emojis[i - 8 - 1];
      emoji.className =
        "card-back absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center text-6xl";
      tile.children[0].appendChild(emoji);
      //   tile.innerText = i - 8;
    } else {
      tile.dataset.key = i;
      emoji.innerText = emojis[i - 1];
      emoji.className =
        "card-back absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center text-6xl";
      tile.children[0].appendChild(emoji);
      //   tile.innerText = i;
    }
    setTimeout(() => {
      grid.appendChild(tile);
      if (grid.children.length == 16) {
        addAnimListener();
      }
    }, Math.floor(Math.random() * 100));
  }
}
addTiles();
// 1:firsElement

// event Delegation
grid.addEventListener("click", (e) => {
  let clickedBox = e.target.closest(".tile");
  if (clickedBox) {
    if (
      track.hasOwnProperty(clickedBox.dataset.key) &&
      track[clickedBox.dataset.key] != clickedBox
    ) {
      console.log("second-time");
      setTimeout(() => {
        clickedBox.style.visibility = "hidden";
        clickedBox.style.pointerEvents = "none";
        track[clickedBox.dataset.key].style.visibility = "hidden";
        track[clickedBox.dataset.key].style.pointerEvents = "none";
        delete track[clickedBox.dataset.key];
        //display results
        totalSolved++;
        if (totalSolved == 8) {
          let endTime=new Date();
          let totalTimeTaken=startTime.getTime()-endTime.getTime();
          results(totalMoves,-totalTimeTaken/1000)
        }
      }, 1000);
      console.log(track);
    } else if (track[clickedBox.dataset.key] == clickedBox) {
      delete track[clickedBox.dataset.key];
      return;
    } else {
      for (const key in track) {
        setTimeout(() => {
          track[key].dispatchEvent(new Event("click"));
          delete track[key];
        }, 510);
      }

      console.log("first-time");
      track[clickedBox.dataset.key] = clickedBox;
      console.log(track);
    }
  }
  totalMoves++;
});

function addAnimListener() {
  const cards = document.querySelectorAll(".tile");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });
}


//showing final results
function results(moves, time) {
  document.querySelector("body").innerHTML = `
  <div class="finalResults bg-white shadow-2xl rounded-2xl p-6 flex flex-col items-center text-center w-[90%] max-w-md mx-auto relative top-5 border border-gray-200">
    
    <h1 class="text-4xl font-extrabold text-red-500 mb-4 tracking-wide">
      🏆 Winner!
    </h1>

    <div class="space-y-3 text-lg font-semibold text-gray-700">
      <h2 class="bg-green-100 text-green-600 px-4 py-2 rounded-lg">
        Total Moves: <span class="font-bold">${moves}</span>
      </h2>
      <h2 class="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg">
        Time Taken: <span class="font-bold">${time} secs</span>
      </h2>
    </div>

  </div>
`;

}
