import {riyalSaudiFs} from '@public/fonts/fonts';
import {Flex, MantineFontSize, MantineStyleProps, Text} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useKbCurrencyDisplay} from '@core-adapter/_lib/components/kb-currency-display/hooks/use-kb-currency-display';

/**
 * KbCurrencyDisplay displays a translated label and a decoded Saudi Riyal currency value,
 * with optional custom font styling for the currency.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.t - Translation function for internationalization.
 * @param {Object} props.labelSchema - Schema for the label to be displayed alongside the currency.
 * @param {string} props.labelSchema.label - The label key to display (will be translated).
 * @param {MantineFontSize} [props.labelSchema.fz] - Optional font size for the label and currency.
 * @param {MantineStyleProps['fw']} [props.labelSchema.fw] - Optional font weight for the label and currency.
 *
 * @returns {React.ReactElement} - Returns a Flex container with the translated label and the decoded currency value.
 */

/**
 * this example for KbCurrencyDisplay usage:
 * <KbCurrencyDisplay t={t} labelSchema={{label: 'range', fz: 'md', fw: 'normal'}} />
 * */

export const KbCurrencyDisplay = ({
	t, //TODO:: to be removed as prop and passed translated directly like button component
	labelSchema,
	wrapCurrencyWithParentheses = true
}: {
	t: ITranslateFunction;
	wrapCurrencyWithParentheses?: boolean;
	labelSchema: {
		label: string;
		fz?: MantineFontSize;
		fw?: MantineStyleProps['fw'];
	};
}): React.ReactElement => {
	const {isCustomSarCurrency, decodedCurrency} = useKbCurrencyDisplay({});
	const {label, fz, fw} = {fw: 500, fz: 'md', ...labelSchema};

	return (
		<Flex gap={5}>
			{label && (
				<Text span fz={fz} fw={fw}>
					{t(label)}
				</Text>
			)}
			<Text className={isCustomSarCurrency ? riyalSaudiFs.className : ''} fz={fz} fw={fw}>
				{wrapCurrencyWithParentheses ? `(${decodedCurrency})` : decodedCurrency}
			</Text>
		</Flex>
	);
};
