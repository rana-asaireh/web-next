import {riyalSaudiFs} from '@public/fonts/fonts';
import {Flex, Text} from '@mantine/core';
import {useKbSaudiRiyal} from '@core-adapter/_lib/components/kb-saudi-riyal/hooks/use-kb-saudi-riyal';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const KbSaudiRiyal = ({
	t,
	labelSchema
}: {
	t: ITranslateFunction;
	labelSchema: {
		label: string;
		fz?: string;
		fw?: number | string;
	};
}): React.ReactElement => {
	const {isCustomSarCurrency, decodedCurrency} = useKbSaudiRiyal();
	const {label, fz, fw} = {fw: 500, fz: 'md', ...labelSchema};

	return (
		<Flex>
			{label && (
				<Text span fz={fz} fw={fw}>
					{t(label)}
				</Text>
			)}
			<Text className={isCustomSarCurrency ? riyalSaudiFs.className : ''} fz={fz} fw={fw}>
				({decodedCurrency})
			</Text>
		</Flex>
	);
};
