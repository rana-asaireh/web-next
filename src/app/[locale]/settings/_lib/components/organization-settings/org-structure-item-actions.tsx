'use client';

import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IOrgStructureItemActionsProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {
	useOrgStructureHeaderButtonsActions,
	useOrgStructureItemActions
} from '@settings/_lib/hooks/organization-settings/use-org-structure-actions';
import {useTranslations} from 'next-intl';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';

const OrgStructureItemActions = ({org, deleted, withDeleteButton = true}: IOrgStructureItemActionsProps): ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {handleOrgStructureAction, getModalTranslations, requiredPermissions} = useOrgStructureItemActions({org});
	const {onClickEdit} = useOrgStructureHeaderButtonsActions();

	return (
		<Flex justify="center" mt="md">
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={{
					...org,
					canDeleted: !deleted && withDeleteButton,
					canRestore: deleted
				}}
				t={getModalTranslations as ITranslateFunction}
				onClickDeleteButton={({actionType, item: _item}) => handleOrgStructureAction({actionType})}
				onClickEditButton={({item: _item}) => onClickEdit(org)}
				actionsModalSchema={{
					footer: (props) => (
						<KbModalFooter
							{...props}
							modalSchema={{
								...props.modalSchema,
								submitLabel: t('submit'),
								closeLabel: t('close'),
								type: 'danger'
							}}
						/>
					),
					size: 'md'
				}}
			/>
		</Flex>
	);
};

export default OrgStructureItemActions;
