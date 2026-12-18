import { useEffect, useState } from "react";

function Licznik() {
	const [licznik, setLicznik] = useState(0);

	// tylko raz, po załadowaniu komponentu
	useEffect(() => {
		console.log("Hello world");
	}, []);

	// za każdym razem, gdy zmieni się licznik
	useEffect(() => {
		console.log(`Licznik zwiększył się do ${licznik}`);
	}, [licznik]);

	return (
		<div>
			<div>{licznik}</div>
			<button onClick={() => setLicznik(licznik + 1)}>Dodaj</button>
		</div>
	);
}

export default Licznik;
