import {ILanguages} from '@jobs/_lib/models/job-doc';
import {Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getApplicantLanguages} from '@users/_lib/utils/applicant';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {
	KbProgress,
	Level,
	ITranslatedEntity,
	KbNoResult
} from '@bloovo/web-core/ui';

const MiniCvCardLanguages = ({
	applicantLanguages,
	t
}: {
	applicantLanguages?: {languages?: ILanguages[]};
	t: ITranslateFunction;
}): React.ReactNode => {
	const locale = useLocale();

	return applicantLanguages?.languages?.length ? (
		<Stack gap="lg">
			{applicantLanguages.languages.map(({language, level, _id}) => (
				<KbProgress
					key={_id}
					level={level as Level}
					label={getApplicantLanguages({
						language: language as ITranslatedEntity,
						locale: locale as LanguagesAbbreviations
					})}
				/>
			))}
		</Stack>
	) : (
		<KbNoResult label={t('no_available_data')} />
	);
};

export default MiniCvCardLanguages;
