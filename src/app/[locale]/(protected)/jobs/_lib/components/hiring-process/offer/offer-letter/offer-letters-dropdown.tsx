import {KbDropdownByApi} from '@bloovo/web-core/ui';
import {getOfferLetterTemplateSchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-letter-template-schema';
import {useTranslations} from 'next-intl';

const OfferLettersDropdown = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const offerLetterTemplatesListSchema = getOfferLetterTemplateSchema({t});

	return (
		<>
			{offerLetterTemplatesListSchema?.map((input) => {
				return <KbDropdownByApi key={input.name} schema={{...input}} />;
			})}
		</>
	);
};

export default OfferLettersDropdown;
