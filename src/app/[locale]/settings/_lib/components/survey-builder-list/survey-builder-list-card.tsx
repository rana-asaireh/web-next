import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {ISurvey} from '@settings/_lib/models/survey-builder-list/survey-builder.interface';
import {SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-list.permissions';
import {useSurveyBuilderListActions} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-actions';
import {IconListDetails} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';

export const SurveyBuilderListCard = ({
	survey
}: {
	survey: ISurvey;
}): React.ReactElement => {
	const t = useTranslations('survey_builder_list');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} =
		useSurveyBuilderListActions();

	const {name, created_at, deleted, _id} = survey;

	return (
		<KbListSecondaryCard
			t={t}
			title={name || ''}
			subTitle={`${t('created_on')}: ${formatDate({dateString: created_at || '', locale})}`}
			item={{
				...survey,
				_id,
				name,
				type: 'survey',
				translations: {},
				canDeleted: !deleted,
				canRestore: !!deleted
			}}
			key={_id}
			allowedUserTypes={[]}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={<IconListDetails stroke={1.5} size={20} />}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS.canUpdateSurveyBuilderList()
					.requiredPermissions!,
				deleteRestore:
					SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS.canDeleteSurveyBuilderList()
						.requiredPermissions!
			}}
		/>
	);
};
