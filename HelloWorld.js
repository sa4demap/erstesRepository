const readline = require("readline/promises");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const geheimzahl = Math.floor(Math.random() * 100) + 1;
  let versuche = 0;

  console.log("Ich denke an eine Zahl zwischen 1 und 100.");

  while (true) {
    const eingabe = await rl.question("Dein Tipp: ");
    const tipp = Number(eingabe);

    if (eingabe.trim().toLowerCase() === "q") {
      console.log("Spiel beendet.");
      break;
    }

    if(isNaN(eingabe)){
      console.log("Bitte gib' eine Zahl ein.");
      continue;
    }

    if(eingabe.trim() === " " || tipp < geheimzahl){
      console.log("Höher");
      versuche += 1;
    }else if(tipp > geheimzahl){
      console.log("niedriger");
      versuche += 1;
    }else if(tipp === geheimzahl){
      console.log("Erfolg!");
      versuche += 1;
      break;
    }



    // TODO 1: Ist die Eingabe keine Zahl? Dann Hinweis ausgeben und weiter (continue)
    // TODO 2: versuche um 1 erhöhen
    // TODO 3: Tipp zu klein: "höher", zu groß: "niedriger"
    // TODO 4: Tipp richtig: Erfolg und Anzahl der Versuche ausgeben, Schleife beenden (break)
  }

  rl.close();
}

main();