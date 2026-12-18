import { useState } from "react";

function Logowanie() {
	const [nazwa, setNazwa] = useState("");
	const [haslo, setHaslo] = useState("");
	const [powtorz, setPowtorz] = useState("");

	const czyPuste = nazwa === "" || haslo === "" || powtorz === "";

	function zaloguj() {
		if (haslo !== powtorz) {
			alert("Hasła nie są zgodne");
		} else {
			alert("Zalogowano poprawnie");
		}
	}

	return (
		<div>
			<label>
				Nazwa użytkownika
				<input type="text" value={nazwa} onChange={(e) => setNazwa(e.target.value)} />
			</label>
			<label>
				Hasło
				<input type="text" value={haslo} onChange={(e) => setHaslo(e.target.value)} />
			</label>
			<label>
				Powtórz Hasło
				<input type="text" value={powtorz} onChange={(e) => setPowtorz(e.target.value)} />
			</label>
			<button disabled={czyPuste} onClick={zaloguj}>
				Logowanie
			</button>
		</div>
	);
}

export default Logowanie;
