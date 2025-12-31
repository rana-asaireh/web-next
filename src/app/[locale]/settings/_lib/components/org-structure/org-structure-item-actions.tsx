'use client';

import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {KbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IOrgStructureItemActionsProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {
	useOrgStructureActions,
	useOrgStructureItemActions
} from '@settings/_lib/hooks/org-structure/use-org-structure-actions';
import {useTranslations} from 'next-intl';

const OrgStructureItemActions = ({org, deleted}: IOrgStructureItemActionsProps): ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {hasPermission, isAllowedUserTypeToPerformAction, handleOrgStructureAction, getModalTranslations} =
		useOrgStructureItemActions({org});
	const {onClickEdit, requiredPermissions} = useOrgStructureActions();

	return (
		<Flex justify="center" mt="md">
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				item={{
					...org,
					canDeleted: !deleted,
					canRestore: deleted,
					type: 'Organization'
				}}
				allowedUserTypes={[]}
				t={getModalTranslations as ITranslateFunction}
				onClickDeleteButton={({actionType, item: _item}) => handleOrgStructureAction({actionType})}
				onClickEditButton={({item: _item}) => onClickEdit(org)}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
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
