export interface Student {
	imie: string;
	nazwisko: string;
	rocznik: number;
}

export const przykladowiStudenci: Student[] = [
	{ imie: "Jan", nazwisko: "Kowalski", rocznik: 2004 },
	{ imie: "Anna", nazwisko: "Nowak", rocznik: 2005 },
	{ imie: "Piotr", nazwisko: "Wiśniewski", rocznik: 2003 },
];
