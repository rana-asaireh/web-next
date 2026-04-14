'use client';

import {ReactNode} from 'react';
import {Stack, Card, Flex, Text, Group} from '@mantine/core';
import useOrgStructureUpdatePage from '@settings/_lib/hooks/organization-settings/org-structure/use-org-structure-update-page';
import OrgStructureUnitsTree from '@settings/_lib/components/organization-settings/org-structure-units-tree';
import OrgUnitExtraApproversModal from '@settings/_lib/components/organization-settings/org-unit-extra-approvers-modal';
import {KbButton} from '@bloovo/web-core/ui';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import OrgUnitForm from '@settings/_lib/components/organization-settings/org-unit-form';
import OrgStructureItem from '@settings/_lib/components/organization-settings/org-structure-item';
import OrgStructureUpdatePageLoading from '@settings/_lib/components/organization-settings/org-structure-update-page-loading';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import KbSecondaryListLayout from '@theme/_lib/components/kb-secondary-list-layout/kb-secondary-list-layout';

const OrgStructureUpdatePage = (): ReactNode => {
	const {
		t,
		organization,
		units,
		unitsPage,
		unitsPages,
		unitsTotalDocs,
		queryString,
		isOrgLoading,
		isActionLoading,
		modalOpened,
		extraApproversModalOpened,
		selectedUnit,
		activeLevelId,
		orgId,
		actionError,
		isUnitsLoading,
		handleLevelChange,
		handleAdd,
		handleEdit,
		handleSubmit,
		handleCloseModal,
		handleOpenExtraApprovers,
		handleCloseExtraApprovers,
		onDeleteUnit
	} = useOrgStructureUpdatePage();

	return (
		<>
			{isOrgLoading ? (
				<OrgStructureUpdatePageLoading />
			) : (
				<Stack gap="0">
					<KbBackWithTitle title={t('update')} withBack={true} />

					<OrgStructureItem
						organization={organization}
						activeStep={activeLevelId || undefined}
						withDeleteButton={false}
						onLevelChange={handleLevelChange}
					/>

					<Flex align="center" justify="space-between" my="md">
						<Text>{t('organization_details')}</Text>
						<Group>
							{!!units.length && (
								<KbButton
									schema={{
										label: t('add_extra_approvers'),
										variant: 'default',
										fullWidth: false
									}}
									onClick={handleOpenExtraApprovers}
								/>
							)}
							<KbButton
								schema={{
									label: t('add_new_unit'),
									fullWidth: false
								}}
								onClick={() => handleAdd(null)}
							/>
						</Group>
					</Flex>

					<Card radius="md" mih="50vh">
						<Stack px="md" mih="inherit" justify={!units.length ? 'center' : 'flex-start'}>
							{!!units.length ? (
								<KbSecondaryListLayout
									queryString={queryString}
									contentLoading={<OrgStructureUpdatePageLoading />}
									page={unitsPage}
									pages={unitsPages}
									totalDocs={unitsTotalDocs}
								>
									<OrgStructureUnitsTree
										units={units}
										orgId={orgId}
										onAdd={handleAdd}
										onEdit={handleEdit}
										onDelete={onDeleteUnit}
									/>
								</KbSecondaryListLayout>
							) : (
								!isUnitsLoading && (
									<KbNoResultWrapper
										label={t('no_units_found')}
										labelSchema={{c: LAYOUT_COLORS.HEADING, fw: 500, fz: 'lg'}}
									/>
								)
							)}
						</Stack>
					</Card>

					<OrgUnitForm
						opened={modalOpened}
						initialValues={selectedUnit || {}}
						orgId={orgId}
						isLoading={isActionLoading}
						levels={organization?.levels || []}
						error={actionError}
						onSubmit={handleSubmit}
						onCancel={handleCloseModal}
					/>

					<OrgUnitExtraApproversModal
						opened={extraApproversModalOpened}
						orgId={orgId}
						initialApprovers={organization?.final_approvers || []}
						onClose={handleCloseExtraApprovers}
					/>
				</Stack>
			)}
		</>
	);
};

export default OrgStructureUpdatePage;
