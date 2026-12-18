import Produkt from "./Produkt";

const Produkty: string[] = ["Jabłko", "Gruszka", "Banan", "Śliwka", "Truskawka"];

function NowyKoszyk() {
	return (
		<div>
			<h3>Nowy koszyk</h3>
			{Produkty.map((nazwa) => (
				<Produkt key={nazwa} nazwa={nazwa} />
			))}
		</div>
	);
}

export default NowyKoszyk;
