import {IOrgUnit, IOrgUnitNodeActionsProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {useTranslations} from 'next-intl';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {useOrgUnitActions} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-actions';

const OrgUnitNodeActions: React.FC<IOrgUnitNodeActionsProps & {orgId: string}> = ({orgUnit, orgId, onEdit}) => {
	const t = useTranslations('org_structure_settings');
	const {onDeleteUnit, getModalTranslations} = useOrgUnitActions({orgId});

	return (
		<KbListSecondaryCardActions
			item={{
				...orgUnit,
				canDeleted: true,
				type: 'org_unit'
			}}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_ORGANIZATIONS_PERMISSIONS.canUpdateOrganization().requiredPermissions || [],
				deleteRestore: SETTINGS_ORGANIZATIONS_PERMISSIONS.canDeleteOrganization().requiredPermissions || []
			}}
			actionsModalSchema={{
				submitLabel: t('submit')
			}}
			onClickEditButton={({item}) => onEdit(item as unknown as IOrgUnit)}
			onClickDeleteButton={async ({item}) => {
				await onDeleteUnit(item._id);
			}}
			t={getModalTranslations(orgUnit.name)}
		/>
	);
};

export default OrgUnitNodeActions;
