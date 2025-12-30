import './App.css';
import { Input, Button } from 'antd';
import { useTranslation } from 'react-i18next';

const { TextArea } = Input;

function App() {
	const { t } = useTranslation();

	return (
		<>
			<div className='app'>
				<h1>{t('appTitle')}</h1>
				<TextArea
					rows={4}
					style={{ width: '300px', padding: '10px' }}
					placeholder={t('textAreaPlaceholder')}
				/>
				<Button type='primary'> {t('buttonText')} </Button>
				<div style={{ marginTop: '30px', color: '#666' }}>
					<p>{t('hint')}</p>
				</div>
			</div>
		</>
	);
}

export { App };
