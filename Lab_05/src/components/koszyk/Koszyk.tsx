import Produkt from "./Produkt";

function Koszyk() {
	return (
		<div>
			<h3>Koszyk</h3>
			<Produkt nazwa="Jabłko" />
			<Produkt nazwa="Gruszka" />
			<Produkt nazwa="Banan" />
			<Produkt nazwa="Śliwka" />
			<Produkt nazwa="Truskawka" />
		</div>
	);
}

export default Koszyk;
