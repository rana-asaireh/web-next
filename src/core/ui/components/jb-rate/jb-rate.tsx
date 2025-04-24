import {Flex, Group, Rating, Text, Title} from '@mantine/core';
import {IJbRate} from './models/jb-rate';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useEffect, useState} from 'react';

const JbRate = ({
	schema,
	value,
	onChange
}: {
	schema: IJbRate;
	value: number;
	onChange?: ({value}: {value: number}) => void;
}): React.ReactNode => {
	const [rate, setRate] = useState(value);
	const {
		name,
		label,
		fractions,
		emptyIcon,
		fullIcon,
		readonly,
		isRequired,
		size = 'md',
		isRatingRowDirection = false,
		colorLabel = LAYOUT_COLORS.HEADING
	} = schema;

	useEffect(() => {
		setRate(value);
	}, [value]);

	const handleRatingChanged = (value: number) => {
		setRate(value);
		if (onChange) {
			onChange({value});
		}
	};

	return (
		<Flex
			gap="md"
			justify="space-between"
			direction={isRatingRowDirection ? 'row' : 'column'}
		>
			{label && (
				<Group align="center" gap="xs">
					<Title order={6} fz="md" c={colorLabel}>
						{label}
					</Title>
					{isRequired && (
						<Text c={LAYOUT_COLORS.DANGER_COLOR} component="sub">
							*
						</Text>
					)}
				</Group>
			)}
			<Rating
				name={name}
				value={rate}
				fractions={fractions}
				emptySymbol={emptyIcon}
				fullSymbol={fullIcon}
				readOnly={readonly}
				size={size}
				onChange={handleRatingChanged}
			/>
		</Flex>
	);
};

export default JbRate;
