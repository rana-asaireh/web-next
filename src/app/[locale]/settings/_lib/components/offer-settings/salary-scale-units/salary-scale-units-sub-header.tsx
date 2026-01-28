import {Box, Flex, Stack, Text} from '@mantine/core';
import {IkbWorkflowStepItem, KbButton, KbCardActionButton, KbWorkflowStepper} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconPencilMinus, IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import React from 'react';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';

export const SalaryScaleUnitsSubHeader = ({
	stepperSteps,
	selectedLevelId,
	handleLevelSelect,
	handleEditStructure,
	selectedLevelIndex,
	handleOpenCreateModal
}: {
	stepperSteps: IkbWorkflowStepItem[];
	selectedLevelId: string;
	handleLevelSelect: (params: {stageId: string; index: number}) => void;
	selectedLevelIndex: number;
	handleEditStructure: () => void;
	handleOpenCreateModal: () => void;
}): React.ReactElement => {
	const t = useTranslations('salary_scale_structure');

	const {isMediumScreen} = useScreen();

	return (
		<Stack gap="md" w="100%" pb={'md'}>
			<Flex
				justify="space-between"
				align="center"
				bg="white"
				p="md"
				bdrs="lg"
				direction={{base: 'column', md: 'row'}}
				gap={'md'}
			>
				<Box w={isMediumScreen ? '100%' : '90%'}>
					<KbWorkflowStepper
						stepsList={stepperSteps}
						onClick={handleLevelSelect}
						activeStepBackground="var(--mantine-color-primary-filled)"
						activeStep={selectedLevelId}
					/>
				</Box>

				{isMediumScreen ? (
					<KbButton
						schema={{
							label: t('edit'),
							size: 'lg',
							leftSection: <IconPencilMinus size={20} stroke={2} />,
							variant: 'default'
						}}
						onClick={() => handleEditStructure()}
					/>
				) : (
					<Flex align="baseline" mt={'sm'}>
						<KbCardActionButton
							color={LAYOUT_COLORS.BLACK}
							icon={IconPencilMinus}
							onClick={() => handleEditStructure()}
							iconSize={20}
						/>
					</Flex>
				)}
			</Flex>
			<Flex justify="space-between" align="center">
				<Text fw={500} fz="md" c="misc.4">
					{t('list_of_level', {index: selectedLevelIndex + 1})}
				</Text>
				<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateSalaryScaleUnits()}>
					<Box w={140}>
						<KbButton
							schema={{
								label: t('create_new'),
								leftSection: <IconPlus size={20} stroke={2} />,
								size: 'lg'
							}}
							onClick={handleOpenCreateModal}
						/>
					</Box>
				</KbProtected>
			</Flex>
		</Stack>
	);
};
