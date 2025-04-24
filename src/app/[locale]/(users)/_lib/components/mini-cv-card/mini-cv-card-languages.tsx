import {ILanguages} from '@jobs/_lib/models/job-doc';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import {Level} from '@/core/ui/components/jb-progress/models/jb-progress.type';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {getApplicantLanguages} from '@users/_lib/utils/applicant';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@/core/models/translation.interface';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';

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
				<JbProgress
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
		<JbNoResult label={t('no_available_data')} />
	);
};

export default MiniCvCardLanguages;
