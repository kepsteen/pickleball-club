import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
	const [count, setCount] = useState(0);

	return (
		<div className="container py-4">
			<header className="pb-3 mb-4 border-bottom">
				<div className="d-flex align-items-center">
					<a href="https://vite.dev" target="_blank" className="me-3">
						<img src={viteLogo} height="40" alt="Vite logo" />
					</a>
					<a href="https://react.dev" target="_blank" className="me-3">
						<img src={reactLogo} height="40" alt="React logo" />
					</a>
					<h1 className="fs-4 ms-2">Picklebal Club</h1>
				</div>
			</header>

			<div className="p-5 mb-4 bg-body-tertiary rounded-3">
				<div className="container-fluid py-5">
					<h1 className="display-5 fw-bold">Vite + React + Bootstrap</h1>
					<p className="col-md-8 fs-4">
						Bootstrap has been successfully added to your project!
					</p>
					<button
						className="btn btn-primary btn-lg"
						onClick={() => setCount((count) => count + 1)}
					>
						Count is {count}
					</button>
				</div>
			</div>

			<div className="row align-items-md-stretch">
				<div className="col-md-6">
					<div className="h-100 p-5 text-bg-primary rounded-3">
						<h2>Bootstrap Components</h2>
						<p>
							You now have access to all Bootstrap components and utilities.
						</p>
						<button className="btn btn-outline-light" type="button">
							Example Button
						</button>
					</div>
				</div>
				<div className="col-md-6">
					<div className="h-100 p-5 bg-body-tertiary border rounded-3">
						<h2>Customize</h2>
						<p>
							Edit <code>src/App.tsx</code> and save to test HMR.
						</p>
						<button className="btn btn-outline-secondary" type="button">
							Example Button
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
