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
		fw?: number;
	};
}): React.ReactElement => {
	const {isSar, decodedCurrency} = useKbSaudiRiyal();
	const {label, fz, fw} = labelSchema || {fw: 500, fz: 'md'};
	if (!isSar) return <div>{decodedCurrency}</div>;

	return (
		<Flex gap="xs">
			{label && (
				<Text span fz={fz} fw={fw}>
					{t(label)}
				</Text>
			)}
			<Text span className={riyalSaudiFs.className} fz={fz} fw={fw}>
				({decodedCurrency})
			</Text>
		</Flex>
	);
};
