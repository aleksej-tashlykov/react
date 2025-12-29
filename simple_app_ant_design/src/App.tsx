import './App.css';
import { Card, Checkbox } from 'antd';

const thinkers = [
	'Фёдор Достоевский',
	'Лев Толстой',
	'Иммануил Кант',
	'Фридрих Ницше',
	'Альберт Камю',
];

function App() {
	return (
		<>
			<div className='app'>
				<Card title='Какой Ваш любимый автор?' className='card' />
				<Checkbox.Group options={thinkers} className='checkbox' />
			</div>
		</>
	);
}

export { App };
