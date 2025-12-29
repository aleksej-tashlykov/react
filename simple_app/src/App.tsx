import './App.css';

function App() {
	return (
		<>
			<div className='app'>
				<form>
					<div>
						<label>Login</label>
						<input type='text' />
					</div>
					<div>
						<label>Password</label>
						<input type='text' />
					</div>
					<button type='button'>Отправить</button>
				</form>
			</div>
		</>
	);
}

export { App };
