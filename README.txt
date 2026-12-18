HOLLOW TAG - ONLINE (self-hosted)

WHAT THIS IS
A small server plus your full game (4 levels, cutscenes, characters, exit portal).
Everyone who opens the same web address and the same room plays together, with voice chat.
This does NOT need claude.ai. Anyone can join, no account.

RUN IT ON YOUR COMPUTER
1. Install Node.js (free): https://nodejs.org  (choose the LTS download)
2. Unzip this folder. Open a terminal inside it.
3. Type:  npm install
4. Type:  npm start
5. Open http://localhost:3000 in your browser. Press "Play on desktop".
   Friends on the same Wi-Fi can open http://YOUR-COMPUTER-IP:3000

PUT IT ONLINE (so anyone, and Meta Quest, can join)
VR and the microphone need a secure (https) address. Easiest free way:
1. Make a free account at https://render.com
2. Upload this folder to a GitHub repository (github.com, "New repository", "uploading an existing file").
3. On Render: New > Web Service > pick your repository.
   Build command:  npm install      Start command:  npm start
4. Render gives you an https address. Open it on your Quest browser and press "Enter VR".

ROOMS
Add ?room=NAME to the address to play in a private room, for example:
https://your-address.onrender.com/?room=friends
Everyone using the same room name plays together.

VOICE CHAT
Press "Join voice chat" in the menu and allow the microphone. It works here because the
game is not inside the claude.ai page frame. If you are behind a strict network, direct
voice connections may fail (that needs a TURN server, not included).

LEVELS
1 The Hollow Woods, 2 The Underground, 3 The Furnace, 4 The Void, then the ending.
The red EXIT portal behind the start point returns you to the menu.
