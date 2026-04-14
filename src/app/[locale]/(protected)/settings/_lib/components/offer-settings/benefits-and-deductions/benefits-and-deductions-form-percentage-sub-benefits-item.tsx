import React, {ReactNode} from 'react';
import {Stack, Flex, Text, ActionIcon, Box} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {
	getBenefitSubPercentageInputSchema,
	getNameInputsSchema
} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {IBenefitsAndDeductionsFormPercentageSubBenefitsItemProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {useDisclosure} from '@mantine/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useFormContext} from 'react-hook-form';

export const BenefitsAndDeductionsFormPercentageSubBenefitsItem = ({
	namePrefix,
	fieldArrayIndex,
	onRemove
}: IBenefitsAndDeductionsFormPercentageSubBenefitsItemProps): ReactNode => {
	const t = useTranslations('benefits_and_deductions');
	const [opened, {open, close}] = useDisclosure(false);
	const inputSchemas = getNameInputsSchema({
		t,
		namePrefix,
		isSubBenefit: true
	});
	const {setValue, getValues} = useFormContext();
	const onChange = () => {
		const currentNameARValue = getValues(inputSchemas[0].name);
		setValue(`${namePrefix}.name`, currentNameARValue);
	};

	return (
		<>
			<Stack gap="lg" ps="lg">
				<Flex justify="space-between" align="baseline">
					<Stack gap="lg" w={{base: '100%', md: '50%', lg: '40%'}}>
						{inputSchemas?.map((inputSchema) => (
							<Box key={`${namePrefix}-${inputSchema.name}`}>
								<KbInputsRenderer
									inputSchema={inputSchema}
									{...(inputSchema.name.includes('AR') ? {onInputChange: () => onChange()} : {})}
								/>
							</Box>
						))}
					</Stack>
					<ActionIcon variant="outline" color="red" size="md" onClick={open}>
						<IconTrash color="red" size={16} />
					</ActionIcon>
				</Flex>
				<Box w={{base: '100%', md: '50%', lg: '40%'}}>
					<KbInputsRenderer inputSchema={getBenefitSubPercentageInputSchema({t, namePrefix})} />
				</Box>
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
				<Text size="md">{t('delete_sub_benefit_confirmation')}</Text>
			</KbModal>
		</>
	);
};
