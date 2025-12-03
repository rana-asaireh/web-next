import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useTranslations} from 'next-intl';
import {SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-layout.permissions';
import {ISurveyBuilderLayout} from '@settings/_lib/models/survey-builder.interface';
import {useSurveyBuilderLayoutsActions} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layouts-actions';

export const SurveyBuilderLayoutCard = ({layoutData}: {layoutData: ISurveyBuilderLayout}): React.ReactElement => {
	const {onClickDeleteButton, onClickEditButton} = useSurveyBuilderLayoutsActions();
	const t = useTranslations('survey_builder');
	const tSettings = useTranslations('settings');

	const {name, active, deleted, _id} = layoutData;

	return (
		<KbListSecondaryCard
			t={t}
			title={name || ''}
			subTitle={active ? tSettings('active') : tSettings('inactive')}
			subTitleSchema={{c: active ? 'success' : 'danger'}}
			item={{
				...layoutData,
				_id,
				name,
				type: 'layout',
				translations: {},
				canDeleted: !deleted,
				canRestore: !!deleted
			}}
			key={_id}
			allowedUserTypes={[]}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS.canUpdateSurveyBuilderLayout().requiredPermissions!,
				deleteRestore: (!active &&
					SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS.canDeleteSurveyBuilderLayout()
						.requiredPermissions!) as string[]
			}}
		/>
	);
};
