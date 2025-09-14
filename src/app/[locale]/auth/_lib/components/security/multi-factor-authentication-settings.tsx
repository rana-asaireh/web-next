import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

const MultiFactorAuthenticationSettings = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<KbButton
			schema={{
				fullWidth: false,
				label: t('enable_mfa')
			}}
		/>
	);
};

export default MultiFactorAuthenticationSettings;
