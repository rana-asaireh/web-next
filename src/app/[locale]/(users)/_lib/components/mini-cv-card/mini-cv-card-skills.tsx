import {ISkill} from '@jobs/_lib/models/job-doc';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import {Level} from '@/core/ui/components/jb-progress/models/jb-progress.type';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {getApplicantSkills} from '@users/_lib/utils/applicant';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@/core/models/translation.interface';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';

const MiniCvCardSkills = ({
	applicantSkills,
	t
}: {
	applicantSkills?: {skills?: ISkill[]};
	t: ITranslateFunction;
}): React.ReactNode => {
	const locale = useLocale();

	return applicantSkills?.skills?.length ? (
		<Stack gap="lg">
			{applicantSkills?.skills?.map(({skill, level, _id}) => {
				return (
					<JbProgress
						key={_id}
						level={level as Level}
						label={getApplicantSkills({
							skill: skill as ITranslatedEntity,
							locale: locale as LanguagesAbbreviations
						})}
					/>
				);
			})}
		</Stack>
	) : (
		<JbNoResult label={t('no_available_data')} />
	);
};

export default MiniCvCardSkills;
