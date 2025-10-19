'use client';

import {Flex, Box} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {IVisaManagementItemProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementActions from './visa-management-actions';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaBasicInfoSchema} from '@settings/_lib/utils/visa-management-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useVisaManagementModal} from '@settings/_lib/hooks/visa-management/use-visa-management-modal';
import VisaDetailsModal from './visa-details-modal';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import VisaIconPaper from './visa-icon-paper';

const VisaManagementItem = ({
	visaItem
}: IVisaManagementItemProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const locale = useLocale();
	const visaDetailsSchema = getVisaBasicInfoSchema({
		t,
		visaItem,
		locale: locale.toUpperCase() as LANGUAGES_ABBREVIATION
	});
	const {
		showViewDetailsModal,
		selectedVisa,
		closeViewDetailsModal,
		openViewDetailsModal
	} = useVisaManagementModal();

	return (
		<KbListPrimaryCard>
			<Flex
				display="flex"
				direction={{base: 'column', sm: 'row'}}
				gap="md"
				justify="space-between"
			>
				<Flex align="center" justify="space-between">
					<VisaIconPaper />
					<Box display={{base: 'flex', sm: 'none'}}>
						<VisaManagementActions
							visaItem={visaItem}
							openViewDetailsModal={openViewDetailsModal}
						/>
					</Box>
				</Flex>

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
					<Box display={{base: 'none', sm: 'flex'}}>
						<VisaManagementActions
							visaItem={visaItem}
							openViewDetailsModal={openViewDetailsModal}
						/>
					</Box>
				</Flex>
			</Flex>

			{showViewDetailsModal && selectedVisa && (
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
