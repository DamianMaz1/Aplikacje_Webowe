import { useEffect, useState } from "react";

function Odliczanie() {
	// licznik trzymany w dziesiątych częściach sekundy (150 = 15.0 sek)
	const [licznik, setLicznik] = useState(150);
	const [dziala, setDziala] = useState(false);

	useEffect(() => {
		if (!dziala) return;

		const interval = setInterval(() => {
			setLicznik((prev) => (prev > 0 ? prev - 1 : 0));
		}, 100);

		// sprzątanie - zatrzymanie intervalu przy pauzie / odmontowaniu
		return () => clearInterval(interval);
	}, [dziala]);

	useEffect(() => {
		if (licznik === 0) {
			setDziala(false);
		}
	}, [licznik]);

	const koniec = licznik === 0;

	let napis = dziala ? "STOP" : "START";
	if (koniec) {
		napis = "Odliczanie zakończone";
	}

	return (
		<div>
			<div>{(licznik / 10).toFixed(1)} sek</div>
			<button disabled={koniec} onClick={() => setDziala(!dziala)}>
				{napis}
			</button>
		</div>
	);
}

export default Odliczanie;
