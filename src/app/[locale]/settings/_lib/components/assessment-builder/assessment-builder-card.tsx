import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IAssessment} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {useAssessmentBuilderActions} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-actions';
import {IconFileText} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';

export const AssessmentBuilderCard = ({
	assessment
}: {
	assessment: IAssessment;
}): React.ReactElement => {
	const t = useTranslations('assessment_builder');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} =
		useAssessmentBuilderActions();

	return (
		<KbListSecondaryCard
			t={t}
			title={assessment.name || ''}
			subTitle={`${t('created_on')}: ${formatDate({dateString: assessment.created_at || '', locale})}`}
			item={{
				...assessment,
				_id: assessment._id,
				name: assessment.name || '',
				translations: {},
				canDeleted: !assessment.deleted,
				canRestore: !!assessment.deleted
			}}
			key={assessment._id}
			allowedUserTypes={[]}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={<IconFileText stroke={1.5} size={20} />}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canUpdateAssessmentBuilder()
					.requiredPermissions!,
				deleteRestore:
					SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canDeleteAssessmentBuilder()
						.requiredPermissions!
			}}
			titleSchema={{fw: 500, fz: 'md'}}
			subTitleSchema={{fw: 400, fz: 'md'}}
		/>
	);
};
