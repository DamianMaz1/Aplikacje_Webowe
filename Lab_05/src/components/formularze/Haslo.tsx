import { useState } from "react";

function Haslo() {
	const [haslo, setHaslo] = useState("");
	const [powtorz, setPowtorz] = useState("");

	let wiadomosc = "";
	if (haslo === "" && powtorz === "") {
		wiadomosc = "Proszę wprowadzić hasło";
	} else if (haslo !== powtorz) {
		wiadomosc = "Hasła nie są zgodne";
	}

	return (
		<div>
			<label>
				Hasło
				<input type="text" value={haslo} onChange={(e) => setHaslo(e.target.value)} />
			</label>
			<label>
				Powtórz Hasło
				<input type="text" value={powtorz} onChange={(e) => setPowtorz(e.target.value)} />
			</label>
			<div>{wiadomosc}</div>
		</div>
	);
}

export default Haslo;
