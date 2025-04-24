import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {getOfferLetterTemplateSchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-letter-template-schema';
import {useTranslations} from 'next-intl';

const OfferLettersDropdown = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const offerLetterTemplatesListSchema = getOfferLetterTemplateSchema({t});

	return (
		<>
			{offerLetterTemplatesListSchema?.map((input) => {
				return <JbDropdownByApi key={input.name} schema={{...input}} />;
			})}
		</>
	);
};

export default OfferLettersDropdown;
