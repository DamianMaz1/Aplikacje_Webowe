interface GoodbyeProps {
	name: string;
}

function Goodbye(props: GoodbyeProps) {
	return <h3>Goodbye, {props.name}</h3>;
}

export default Goodbye;
