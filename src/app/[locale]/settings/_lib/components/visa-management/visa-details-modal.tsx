'use client';

import {
	Stack,
	Grid,
	GridCol,
	Flex,
	useMantineTheme,
	Center
} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconWorld} from '@tabler/icons-react';
import {KbModal} from '@bloovo/web-core/ui';
import {IVisaDetailsModalProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementItemText from './visa-management-item-text';
import {getVisaDetailsSchema} from '@settings/_lib/utils/visa-management-schema';
import VisaDetailsModalFooter from './visa-details-modal-footer';
import {useLocale} from 'next-intl';
import {VISA_MANAGEMENT_PERMISSIONS} from '../../permissions/settings.visa-management.permissions';

const VisaDetailsModal = ({
	opened,
	onClose,
	visaItem,
	setOpened
}: IVisaDetailsModalProps): React.ReactNode => {
	const t = useTranslations('visa_management');
	const theme = useMantineTheme();
	const locale = useLocale();
	const visaDetailsSchema = getVisaDetailsSchema({t, visaItem, locale});

	return (
		<KbModal
			modalSchema={{
				title: t('visa_details'),
				size: 'md',
				closeIcon: true,
				footer: () => <VisaDetailsModalFooter onClose={onClose} />
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={
				VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails()
					.allowedUserTypes ?? []
			}
			onCloseModal={onClose}
		>
			<Grid>
				<GridCol span={{base: 12, md: 8}}>
					<Stack gap="md">
						{visaDetailsSchema.map(({label, value}, index) => (
							<VisaManagementItemText
								key={index}
								label={label}
								value={value}
								isVertical={true}
							/>
						))}
					</Stack>
				</GridCol>

				<GridCol span={{base: 12, md: 4}}>
					<Flex w="100%" h="100%" justify="center">
						<Center bg="primary.1" w={115} h={125} bdrs="md">
							<IconWorld
								size={80}
								color={theme.colors.primary[5]}
							/>
						</Center>
					</Flex>
				</GridCol>
			</Grid>
		</KbModal>
	);
};

export default VisaDetailsModal;
