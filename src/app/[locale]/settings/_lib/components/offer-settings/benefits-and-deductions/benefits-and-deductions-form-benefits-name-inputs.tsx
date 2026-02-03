import React, {ReactNode} from 'react';
import {Stack, Flex, Text, ActionIcon, Divider, Box} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {getNameInputsSchema} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {IBenefitsAndDeductionsFormBenefitsNameInputsProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {useDisclosure} from '@mantine/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useFormContext} from 'react-hook-form';

export const BenefitsAndDeductionsFormBenefitsNameInputs = ({
	fieldArrayIndex,
	namePrefix,
	children,
	onRemove
}: IBenefitsAndDeductionsFormBenefitsNameInputsProps): ReactNode => {
	const t = useTranslations('benefits_and_deductions');
	const [opened, {open, close}] = useDisclosure(false);
	const counterValue = fieldArrayIndex < 9 ? `0${fieldArrayIndex + 1}` : `${fieldArrayIndex + 1}`;
	const inputSchemas = getNameInputsSchema({
		t,
		namePrefix
	});
	const {setValue, getValues} = useFormContext();
	const onChange = () => {
		const currentNameARValue = getValues(inputSchemas[0].name);
		setValue(`${namePrefix}.name`, currentNameARValue);
	};

	return (
		<>
			<Stack gap="lg">
				<Flex justify="space-between" align="center">
					<Text fw="bold" c="black">
						{t('n_benefit', {number: counterValue})}
					</Text>
					<ActionIcon variant="outline" color="red" size="md" onClick={open}>
						<IconTrash color="red" size={16} />
					</ActionIcon>
				</Flex>
				<Divider />
				{inputSchemas?.map((inputSchema) => (
					<Box key={`${namePrefix}-${inputSchema.name}`} w={{base: '100%', md: '50%', lg: '40%'}}>
						<KbInputsRenderer
							inputSchema={inputSchema}
							{...(inputSchema.name.includes('AR') ? {onInputChange: () => onChange()} : {})}
						/>
					</Box>
				))}
				{children}
			</Stack>
			<KbModal
				opened={opened}
				onCloseModal={close}
				onSubmitClick={() => onRemove(fieldArrayIndex)}
				modalSchema={{
					title: t('delete'),
					type: 'danger',
					closeLabel: t('close'),
					closeIcon: true
				}}
			>
				<Text size="md">{t('delete_main_benefit_confirmation')}</Text>
			</KbModal>
		</>
	);
};
