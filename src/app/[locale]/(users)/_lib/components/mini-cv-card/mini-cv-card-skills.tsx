import {ISkill} from '@jobs/_lib/models/job-doc';
import {Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getApplicantSkills} from '@users/_lib/utils/applicant';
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
					<KbProgress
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
		<KbNoResult label={t('no_available_data')} />
	);
};

export default MiniCvCardSkills;
