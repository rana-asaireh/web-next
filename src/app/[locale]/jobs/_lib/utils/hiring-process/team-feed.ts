import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ITeamFeedStage} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/team-feed-form/models/team-feed';

export const getTeamFeedStage = ({
	stage,
	locale
}: {
	stage: ITeamFeedStage;
	locale: LanguagesAbbreviations;
}): string => {
	return (
		stage?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
			?.name || ''
	);
};
