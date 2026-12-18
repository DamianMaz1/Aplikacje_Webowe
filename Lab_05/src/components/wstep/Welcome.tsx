interface WelcomeProps {
	name: string;
	age?: number;
}

// K / M na podstawie ostatniej litery imienia (a = kobieta)
function plec(name: string): string {
	return name.toLowerCase().endsWith("a") ? "K" : "M";
}

function Welcome(props: WelcomeProps) {
	return (
		<h3>
			Hello, {props.name} ({plec(props.name)}){props.age !== undefined && `, wiek: ${props.age}`}
		</h3>
	);
}

export default Welcome;
