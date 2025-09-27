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
import {useParams} from 'next/navigation';
import {IconWorld} from '@tabler/icons-react';
import {KbModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IVisaDetailsModalProps} from '@settings/_lib/models/visa-management.interface';
import VisaManagementItemText from '../visa-management-item/visa-management-item-text';
import {getVisaDetailsSchema} from '@settings/_lib/utils/visa-management-schema';
import VisaDetailsModalFooter from './visa-details-modal-footer';

const VisaDetailsModal = ({
	opened,
	onClose,
	visaItem
}: IVisaDetailsModalProps): React.ReactNode => {
	const t = useTranslations('settings_visa_management');
	const theme = useMantineTheme();
	const {locale} = useParams<{locale: string}>();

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
			setOpened={(_opened: boolean) => undefined}
			allowedUserTypes={[USER_TYPE.ADMIN]}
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
						<Center bg="primary.0" w={115} h={125} bdrs="md">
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
