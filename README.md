# Word Impostor Game
Came accross this game via fullsquadgaming on YT shorts.  
The group is given a word, except 1 person, the group then must correctly guess who the impostor is to win, otherwise the impostor win.

# Flow
1. prompt on how many players are playing (i guess the minimum is 3?)
2. game start, the screen ask for the 1st player. give the device to the 1st player.
3. the 1st player then click the button to reveal the word, word gets revealed.
4. the 1st player click confirm, then the screen ask for the 2nd player. and so on.
5. on the last player confirm, the screen simply goes "discuss, go another round or pick who the impostor is!"
6. the last screen also has a "end game" button, which alert to confirm, then reveals who the impostor is.

# Flow to code
1. prompt on how many players are playing (i guess the minimum is 3?)
  - players state
2. game start, the screen ask for the 1st player. give the device to the 1st player.
  - loop start, currentPlayer state
  - reveal = false
3. the 1st player then click the button to reveal the word, word gets revealed.
  - on click reveal = true
4. the 1st player click confirm, then the screen ask for the 2nd player. and so on.
  - currentPlayer incremented on confirm click (also check if currentPlayer = players)
  - reveal is reset to false
5. on the last player confirm, the screen simply goes "discuss, go another round or pick who the impostor is!"
  - based on confirm click check, this screen is revealed
6. the last screen also has an "end game" button, which alert to confirm, then reveals who the impostor is.
  - end game should alert confirm, if confirmed reveal all roles
  