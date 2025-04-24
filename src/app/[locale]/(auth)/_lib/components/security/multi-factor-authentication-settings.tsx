import JbButton from '@core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';

const MultiFactorAuthenticationSettings = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<JbButton
			schema={{
				fullWidth: false,
				label: t('enable_mfa')
			}}
		/>
	);
};

export default MultiFactorAuthenticationSettings;
