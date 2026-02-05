import {ActionIcon, Box, Card, Flex, Stack} from '@mantine/core';
import {IconMinus, IconPlus} from '@tabler/icons-react';
import {IOrgUnitNodeProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import classes from '@settings/_lib/components/organization-settings/styles/org-structure-units-tree.module.css';
import OrgUnitNodeActions from './org-unit-node-actions';
import OrgUnitDetailDisplay from './org-unit-detail-display';
import {useOrgUnitNode} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-node';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const OrgUnitNode: React.FC<IOrgUnitNodeProps> = ({
	orgUnit,
	allOrgUnits,
	orgId,
	isLastChild,
	isRootNode,
	onAddChildUnit,
	onEditUnit,
	onDeleteUnit
}) => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {isExpanded, isLoadingChildren, childUnits, hasChildrenUnits, shouldRenderChildren, handleToggleExpand} =
		useOrgUnitNode({orgUnit, allOrgUnits});
	const {settings} = useWebsiteSettings();
	const orgUnitName = getFieldTranslation({field: orgUnit, locale});

	return (
		<Box
			component="li"
			className={`${classes.node} ${isLastChild ? classes.isLastChild : ''} ${
				isRootNode ? classes.rootNode : ''
			}`}
		>
			<Flex
				className={`${classes.nodeContent} ${
					hasChildrenUnits && isExpanded && shouldRenderChildren ? classes.hasChildrenUnits : ''
				}`}
				pos="relative"
				gap="sm"
			>
				<Flex w={32} h={32} align="center" justify="center">
					{hasChildrenUnits ? (
						<ActionIcon
							onClick={handleToggleExpand}
							variant={isExpanded ? 'default' : 'filled'}
							size="md"
							bdrs="md"
							c={isExpanded ? '#000' : '#fff'}
							loading={isLoadingChildren}
							className={classes.collapseButton}
						>
							{isExpanded ? <IconMinus size={16} /> : <IconPlus size={16} />}
						</ActionIcon>
					) : (
						!isRootNode && (
							<Box
								w="8px"
								h="8px"
								bg="var(--mantine-color-primary-filled)"
								bdrs="50%"
								pos="relative"
								className={classes.dot}
							/>
						)
					)}
				</Flex>

				<Stack style={{flex: 1}} gap={4}>
					<Card className={classes.card} padding="md" bg="#f4f7fc" bdrs="md" flex={1}>
						<Flex justify="space-between" align="center" gap="md">
							<KbTruncatedText
								tooltipText={orgUnitName}
								textSchema={{fz: 'sm', fw: 500, flex: 1, maw: '300px'}}
							>
								{orgUnitName}
							</KbTruncatedText>
							<OrgUnitNodeActions orgUnit={orgUnit} orgId={orgId} onEdit={onEditUnit} />
						</Flex>

						<Stack gap="xs">
							<OrgUnitDetailDisplay labelKey="hiring_managers" details={orgUnit.hiring_managers} />
							{settings?.enable_business_partner && (
								<OrgUnitDetailDisplay
									labelKey="business_partners"
									details={orgUnit.business_partners}
								/>
							)}
							<OrgUnitDetailDisplay
								labelKey="approvers"
								details={orgUnit.approvers?.approvers}
								isApproversDisplay
							/>
							{settings?.approver_cycle_for_offer_requisition && (
								<OrgUnitDetailDisplay
									labelKey="offer_approvers"
									details={orgUnit.offer_requisition_approvers?.approvers}
									isApproversDisplay
								/>
							)}
							{settings?.job_vacancy_approver_cycle_enabled && (
								<OrgUnitDetailDisplay
									labelKey="job_vacancy_approvers"
									details={orgUnit.job_vacancy_approvers?.approvers}
									isApproversDisplay
								/>
							)}
						</Stack>
					</Card>
				</Stack>
			</Flex>

			{isExpanded && shouldRenderChildren && (
				<Box component="ul" className={classes.treeContainer}>
					{childUnits.map((childUnit, index) => (
						<OrgUnitNode
							key={childUnit._id}
							orgUnit={childUnit}
							allOrgUnits={allOrgUnits}
							orgId={orgId}
							isLastChild={index === childUnits.length - 1}
							onAddChildUnit={onAddChildUnit}
							onEditUnit={onEditUnit}
							onDeleteUnit={onDeleteUnit}
						/>
					))}
				</Box>
			)}
		</Box>
	);
};

export default OrgUnitNode;
