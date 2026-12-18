import type { Student } from "./Student";

const Students: Student[] = [
	{ imie: "Jan", nazwisko: "Kowalski", rocznik: 2004 },
	{ imie: "Anna", nazwisko: "Nowak", rocznik: 2005 },
	{ imie: "Piotr", nazwisko: "Wiśniewski", rocznik: 2003 },
];

function Studenci() {
	return (
		<table>
			<thead>
				<tr>
					<th>Imię</th>
					<th>Nazwisko</th>
					<th>Rocznik</th>
				</tr>
			</thead>
			<tbody>
				{Students.map((s, i) => (
					<tr key={i}>
						<td>{s.imie}</td>
						<td>{s.nazwisko}</td>
						<td>{s.rocznik}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}

export default Studenci;
