interface PrzyciskProps {
	onDodaj: () => void;
}

function Przycisk(props: PrzyciskProps) {
	return <button onClick={props.onDodaj}>Dodaj</button>;
}

export default Przycisk;
