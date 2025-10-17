'use client';

import {Flex, Center, useMantineTheme, Paper} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconWorld} from '@tabler/icons-react';
import {IVisaManagementItemProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementActions from './visa-management-actions';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaBasicInfoSchema} from '@settings/_lib/utils/visa-management-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useVisaManagementModal} from '@settings/_lib/hooks/visa-management/use-visa-management-modal';
import VisaDetailsModal from './visa-details-modal';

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
			{/* Desktop and large screens: keep original layout, adjust Paper width for md */}
			<Flex
				display={{base: 'none', sm: 'flex'}}
				direction={{base: 'column', sm: 'row'}}
				gap="sm"
				justify="space-between"
			>
				<Paper
					w={{base: 60, sm: 115}}
					h={{base: 60, sm: 125}}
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

			{/* Small screens: first row Paper + actions, second row details */}
			<Flex
				display={{base: 'flex', sm: 'none'}}
				direction="column"
				gap="sm"
			>
				<Flex align="center" justify="space-between">
					<Paper w={60} h={60} bg="primary.1" radius="md">
						<Center h="100%" w="100%">
							<IconWorld
								size={48}
								color={theme.colors.primary[5]}
							/>
						</Center>
					</Paper>
					<VisaManagementActions
						visaItem={visaItem}
						openViewDetailsModal={openViewDetailsModal}
					/>
				</Flex>

				<Flex direction="column">
					{visaDetailsSchema.map(({label, value}, index) => (
						<VisaManagementItemText
							key={index}
							label={label}
							value={value}
						/>
					))}
				</Flex>
			</Flex>
			{selectedVisa?._id === visaItem._id && (
				<VisaDetailsModal
					opened={showViewDetailsModal}
					onClose={closeViewDetailsModal}
					visaItem={selectedVisa}
					setOpened={() => openViewDetailsModal(selectedVisa)}
				/>
			)}
		</KbListPrimaryCard>
	);
};

export default VisaManagementItem;
