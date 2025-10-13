'use client';

import {Flex, Center, useMantineTheme, Paper} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconWorld} from '@tabler/icons-react';
import {IVisaManagementItemProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementActions from './visa-management-actions';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaBasicInfoSchema} from '@settings/_lib/utils/visa-management-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import VisaManagementModals from './visa-management-modals';
import {useVisaManagementModal} from '@settings/_lib/hooks/visa-management/use-visa-management-modal';

const VisaManagementItem = ({
	visaItem
}: IVisaManagementItemProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const theme = useMantineTheme();
	const visaDetailsSchema = getVisaBasicInfoSchema({t, visaItem});
	const {
		showViewDetailsModal,
		selectedVisa,
		closeViewDetailsModal,
		openViewDetailsModal
	} = useVisaManagementModal();

	return (
		<KbListPrimaryCard>
			<Flex
				direction={{base: 'column', md: 'row'}}
				gap="sm"
				justify="space-between"
			>
				<Paper
					w={{base: 60, md: 115}}
					h={{base: 60, md: 125}}
					bg="primary.1"
					radius="md"
				>
					<Center h="100%" w="100%">
						<IconWorld size={48} color={theme.colors.primary[5]} />
					</Center>
				</Paper>

				<Flex direction="column" justify="space-between" flex={1}>
					<Flex direction="column">
						{visaDetailsSchema.map(({label, value}, index) => (
							<VisaManagementItemText
								key={index}
								label={label}
								value={value}
							/>
						))}
					</Flex>

					<VisaManagementActions
						visaItem={visaItem}
						openViewDetailsModal={openViewDetailsModal}
					/>
				</Flex>
			</Flex>
			{selectedVisa?._id === visaItem._id && (
				<VisaManagementModals
					showViewDetailsModal={showViewDetailsModal}
					selectedVisa={selectedVisa}
					closeViewDetailsModal={closeViewDetailsModal}
					openViewDetailsModal={openViewDetailsModal}
				/>
			)}
		</KbListPrimaryCard>
	);
};

export default VisaManagementItem;
