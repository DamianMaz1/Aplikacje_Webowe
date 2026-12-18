import "./App.css";

import Welcome from "./components/wstep/Welcome";
import Goodbye from "./components/wstep/Goodbye";

import Koszyk from "./components/koszyk/Koszyk";
import NowyKoszyk from "./components/koszyk/NowyKoszyk";

import Licznik from "./components/liczniki/Licznik";
import NowyLicznik from "./components/liczniki/NowyLicznik";

import Formularz from "./components/formularze/Formularz";
import Haslo from "./components/formularze/Haslo";
import Logowanie from "./components/formularze/Logowanie";

import Ternary from "./components/inne/Ternary";
import Aktualizacja from "./components/inne/Aktualizacja";

import Studenci from "./components/studenci/Studenci";
import StudentManager from "./components/studenci/StudentManager";

import LicznikEfekt from "./components/efekty/Licznik";
import Tytul from "./components/efekty/Tytul";
import Odliczanie from "./components/efekty/Odliczanie";

function App() {
	return (
		<div className="app">
			<h1>Lab 5 - React</h1>

			<section>
				<h2>Pierwszy komponent</h2>
				<Welcome name="Sara" age={20} />
				<Welcome name="Damian" />
				<Goodbye name="Sara" />
			</section>

			<section>
				<h2>Zadanie 1.1</h2>
				<Koszyk />
				<h2>Zadanie 1.2</h2>
				<NowyKoszyk />
			</section>

			<section>
				<h2>Zadanie 2.1</h2>
				<Licznik />
				<h2>Zadanie 2.2</h2>
				<NowyLicznik />
			</section>

			<section>
				<h2>Zadanie 3.1</h2>
				<Formularz />
				<h2>Zadanie 3.2</h2>
				<Haslo />
				<h2>Zadanie 3.3</h2>
				<Logowanie />
			</section>

			<section>
				<h2>Zadanie 4.1</h2>
				<Ternary />
				<h2>Zadanie 4.2</h2>
				<Aktualizacja />
			</section>

			<section>
				<h2>Zadanie 5.1</h2>
				<Studenci />
				<h2>Zadanie 5.2</h2>
				<StudentManager />
			</section>

			<section>
				<h2>Zadanie 6.1</h2>
				<LicznikEfekt />
				<h2>Zadanie 6.2</h2>
				<Tytul />
				<h2>Zadanie 6.3</h2>
				<Odliczanie />
			</section>
		</div>
	);
}

export default App;
