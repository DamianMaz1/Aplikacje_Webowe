import { useState } from "react";
import type { Student } from "./Student";

interface DodawanieProps {
	onDodaj: (student: Student) => void;
}

function Dodawanie(props: DodawanieProps) {
	const [imie, setImie] = useState("");
	const [nazwisko, setNazwisko] = useState("");
	const [rocznik, setRocznik] = useState("");
	const [blad, setBlad] = useState("");

	function dodaj() {
		if (imie.trim() === "" || nazwisko.trim() === "" || rocznik.trim() === "") {
			setBlad("Wszystkie pola muszą być wypełnione");
			return;
		}
		const rok = Number(rocznik);
		if (!Number.isInteger(rok)) {
			setBlad("Rocznik musi być liczbą");
			return;
		}

		props.onDodaj({ imie: imie.trim(), nazwisko: nazwisko.trim(), rocznik: rok });
		setImie("");
		setNazwisko("");
		setRocznik("");
		setBlad("");
	}

	return (
		<div>
			<input placeholder="Imię" value={imie} onChange={(e) => setImie(e.target.value)} />
			<input placeholder="Nazwisko" value={nazwisko} onChange={(e) => setNazwisko(e.target.value)} />
			<input placeholder="Rocznik" value={rocznik} onChange={(e) => setRocznik(e.target.value)} />
			<button onClick={dodaj}>Dodaj</button>
			<div>{blad}</div>
		</div>
	);
}

export default Dodawanie;
