import {useTranslations} from 'next-intl';
import {IJbPasswordAcceptanceListItem} from './models/jb-password.interface';
import PasswordAcceptanceListItem from './password-acceptance-list-item';

const PasswordAcceptanceList: React.FC<{
	passwordAcceptanceList: IJbPasswordAcceptanceListItem[];
	value: string;
}> = ({passwordAcceptanceList, value}) => {
	const t = useTranslations('core');

	return (
		<>
			{passwordAcceptanceList?.map(
				({label, regex}: IJbPasswordAcceptanceListItem) => (
					<PasswordAcceptanceListItem
						key={label}
						label={t(label)}
						isPassPasswordRegexPattern={regex.test(value)}
					/>
				)
			)}
		</>
	);
};

export default PasswordAcceptanceList;
