import './App.css';
import { useState } from 'react';
import { Input, Button, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

const { TextArea } = Input;
const { Text } = Typography;

function App() {
	const { t } = useTranslation();
	const [inputText, setInputText] = useState('');
	const [labelText, setLabelText] = useState('Здесь будет текст из поля');

	function buttonHandler() {
		if (inputText.trim().length === 0) {
			setLabelText('Введите текст!');
			return;
		}
		setLabelText(inputText);
		setInputText('');
	}

	return (
		<>
			<div className='app'>
				<h1>{t('appTitle')}</h1>
				<TextArea
					rows={4}
					style={{ width: '300px', padding: '10px', marginBottom: '20px' }}
					placeholder={t('textAreaPlaceholder')}
					value={inputText}
					onChange={(event) => setInputText(event.target.value)}
				/>
				<Button
					type='primary'
					style={{ marginBottom: '20px' }}
					onClick={buttonHandler}
				>
					{t('buttonText')}
				</Button>

				<div>
					<Text strong style={{ fontSize: '16px', color: '#333' }}>
						Текстовая метка
					</Text>
					<Text
						style={{
							display: 'block',
							padding: '10px',
							backgroundColor: 'rgba(190, 189, 189, 0.99)',
							borderRadius: '5px',
						}}
					>
						{labelText}
					</Text>
				</div>

				<div style={{ color: '#666' }}>
					<p>{t('hint')}</p>
				</div>
			</div>
		</>
	);
}

export { App };
