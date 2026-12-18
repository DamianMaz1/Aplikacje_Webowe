import { useState } from "react";
import type { Student } from "./Student";
import { przykladowiStudenci } from "./Student";
import Dodawanie from "./Dodawanie";

function StudentManager() {
	const [students, setStudents] = useState<Student[]>(przykladowiStudenci);

	function dodajStudenta(student: Student) {
		setStudents((prev) => [...prev, student]);
	}

	return (
		<div>
			<table>
				<thead>
					<tr>
						<th>Imię</th>
						<th>Nazwisko</th>
						<th>Rocznik</th>
					</tr>
				</thead>
				<tbody>
					{students.map((s, i) => (
						<tr key={i}>
							<td>{s.imie}</td>
							<td>{s.nazwisko}</td>
							<td>{s.rocznik}</td>
						</tr>
					))}
				</tbody>
			</table>
			<Dodawanie onDodaj={dodajStudenta} />
		</div>
	);
}

export default StudentManager;
