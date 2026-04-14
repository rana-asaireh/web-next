import React, {ReactNode} from 'react';
import {Flex, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {riyalSaudiFs} from '@public/fonts/fonts';
import {useKbCurrencyDisplay} from '@core-adapter/_lib/components/kb-currency-display/hooks/use-kb-currency-display';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';
import CandidateGradientCard from '@users/_lib/components/candidate-item-card/candidate-gradient-card/candidate-gradient-card';

const CandidateGradientCurrencySalaryCard = ({
	label,
	candidateCurrencySalary
}: {
	label: string;
	candidateCurrencySalary: {
		expectedMonthlySalary?: number;
		expectedMonthlySalaryToSysCurrency?: number;
		preferredCurrency?: ICurrency;
	};
}): ReactNode => {
	const {expectedMonthlySalary, expectedMonthlySalaryToSysCurrency, preferredCurrency} =
		candidateCurrencySalary || {};
	const {decodedCurrency, isCustomSarCurrency} = useKbCurrencyDisplay({
		currency: preferredCurrency,
		withTranslation: false
	});

	const {decodedCurrency: defaultCurrency, isCustomSarCurrency: isCustomSarDefaultCurrency} = useKbCurrencyDisplay({
		withTranslation: false
	});

	return (
		<CandidateGradientCard label={label}>
			<Flex justify="flex-end" wrap="wrap" gap="xs" align="center" dir="ltr">
				{!expectedMonthlySalary && (
					<Text fw="500" c={LAYOUT_COLORS.HEADING}>
						-
					</Text>
				)}
				{expectedMonthlySalary && (
					<>
						<Flex gap={isCustomSarCurrency ? '' : 'xs'}>
							<Text
								c={LAYOUT_COLORS.HEADING}
								component="span"
								className={isCustomSarCurrency ? riyalSaudiFs.className : ''}
								fw={isCustomSarCurrency ? '' : '500'}
							>
								{decodedCurrency}
							</Text>
							<Text component="span" fw="500" c={LAYOUT_COLORS.HEADING}>
								{expectedMonthlySalary}
							</Text>
						</Flex>

						{!!expectedMonthlySalaryToSysCurrency && decodedCurrency !== defaultCurrency && (
							<Flex gap={0}>
								<Text
									component="span"
									c={LAYOUT_COLORS.SUB_HEADING}
									className={isCustomSarDefaultCurrency ? riyalSaudiFs.className : ''}
									fz={13}
									fw={isCustomSarDefaultCurrency ? '' : '500'}
								>
									({defaultCurrency})
								</Text>
								<Text component="span" fw="500" fz={13} fs="italic" c={LAYOUT_COLORS.SUB_HEADING}>
									{expectedMonthlySalaryToSysCurrency}
								</Text>
							</Flex>
						)}
					</>
				)}
			</Flex>
		</CandidateGradientCard>
	);
};

export default CandidateGradientCurrencySalaryCard;
